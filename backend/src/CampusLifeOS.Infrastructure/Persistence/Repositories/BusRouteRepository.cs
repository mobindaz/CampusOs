using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading;
using System.Threading.Tasks;
using CampusLifeOS.Application.Common.Interfaces;
using CampusLifeOS.Domain.Entities.Transport;
using CampusLifeOS.Domain.Enumerations;
using CampusLifeOS.Domain.Interfaces;
using CampusLifeOS.Domain.Models;
using Microsoft.EntityFrameworkCore;

namespace CampusLifeOS.Infrastructure.Persistence.Repositories;

public class BusRouteRepository : IBusRouteRepository
{
    private readonly IApplicationDbContext _context;
    private readonly ICurrentUserService _currentUserService;

    public BusRouteRepository(IApplicationDbContext context, ICurrentUserService currentUserService)
    {
        _context = context;
        _currentUserService = currentUserService;
    }

    public async Task<BusRoute?> GetByIdAsync(Guid id, CancellationToken cancellationToken, bool includePasses = false)
    {
        var query = _context.Set<BusRoute>().AsQueryable();
        
        if (includePasses)
        {
            query = query.Include(x => x.Passes);
        }

        return await query.FirstOrDefaultAsync(x => x.Id == id, cancellationToken);
    }

    public async Task<(IReadOnlyList<BusRoute> Items, int TotalCount)> GetAllAsync(BusRouteSearchParams parameters, CancellationToken cancellationToken)
    {
        var query = BuildQuery(parameters);

        var totalCount = await query.CountAsync(cancellationToken);

        // Sorting logic mock
        query = parameters.SortDescending
            ? query.OrderByDescending(x => x.RouteNumber)
            : query.OrderBy(x => x.RouteNumber);

        var items = await query
            .Skip((parameters.PageNumber - 1) * parameters.PageSize)
            .Take(parameters.PageSize)
            .Include(x => x.Passes)
            .ToListAsync(cancellationToken);

        return (items, totalCount);
    }

    public async Task<IReadOnlyList<BusRoute>> GetAllForExportAsync(BusRouteSearchParams parameters, CancellationToken cancellationToken)
    {
        var query = BuildQuery(parameters);
        return await query.OrderBy(x => x.RouteNumber).ToListAsync(cancellationToken);
    }

    public async Task AddAsync(BusRoute route, CancellationToken cancellationToken)
    {
        route.CreatedBy = _currentUserService.UserId;
        route.CreatedAt = DateTime.UtcNow;
        await _context.Set<BusRoute>().AddAsync(route, cancellationToken);
    }

    public Task UpdateAsync(BusRoute route, CancellationToken cancellationToken)
    {
        route.UpdatedBy = _currentUserService.UserId;
        route.UpdatedAt = DateTime.UtcNow;
        _context.Set<BusRoute>().Update(route);
        return Task.CompletedTask;
    }

    public async Task<bool> SoftDeleteAsync(Guid id, CancellationToken cancellationToken)
    {
        var route = await _context.Set<BusRoute>().FirstOrDefaultAsync(x => x.Id == id, cancellationToken);
        if (route == null) return false;

        route.SoftDelete(_currentUserService.UserId);
        _context.Set<BusRoute>().Update(route);
        return true;
    }

    public async Task<TransportStatsModel> GetStatsAsync(CancellationToken cancellationToken)
    {
        var totalRoutes = await _context.Set<BusRoute>().CountAsync(cancellationToken);
        var activeBuses = await _context.Set<BusRoute>().CountAsync(x => x.Status == VehicleStatus.Active, cancellationToken);
        
        var totalPasses = await _context.Set<BusPass>().CountAsync(x => x.Status == PassStatus.Active, cancellationToken);
        var totalRevenue = await _context.Set<BusPass>().SumAsync(x => x.AmountPaid, cancellationToken);
        
        var routes = await _context.Set<BusRoute>().ToListAsync(cancellationToken);
        var occupancy = new Dictionary<string, double>();
        foreach (var r in routes)
        {
            var occ = r.TotalSeats > 0 ? (r.TotalSeats - r.AvailableSeats) / (double)r.TotalSeats * 100 : 0;
            occupancy[r.RouteNumber] = occ;
        }

        return new TransportStatsModel(totalRoutes, activeBuses, totalPasses, totalRevenue, occupancy);
    }

    private IQueryable<BusRoute> BuildQuery(BusRouteSearchParams parameters)
    {
        var query = _context.Set<BusRoute>().AsQueryable();

        if (!string.IsNullOrWhiteSpace(parameters.SearchTerm))
        {
            var term = $"%{parameters.SearchTerm}%";
            query = query.Where(x => EF.Functions.ILike(x.RouteName, term) || 
                                     EF.Functions.ILike(x.RouteNumber, term) ||
                                     EF.Functions.ILike(x.StartPoint, term) ||
                                     EF.Functions.ILike(x.EndPoint, term) ||
                                     (x.DriverName != null && EF.Functions.ILike(x.DriverName, term)));
        }

        if (parameters.Status.HasValue)
        {
            query = query.Where(x => x.Status == parameters.Status.Value);
        }

        if (parameters.MinFee.HasValue)
        {
            query = query.Where(x => x.MonthlyFee >= parameters.MinFee.Value);
        }

        if (parameters.MaxFee.HasValue)
        {
            query = query.Where(x => x.MonthlyFee <= parameters.MaxFee.Value);
        }

        return query;
    }
}
