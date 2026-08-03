using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading;
using System.Threading.Tasks;
using CampusLifeOS.Application.Common.Interfaces;
using CampusLifeOS.Domain.Entities.Transport;
using CampusLifeOS.Domain.Interfaces;
using CampusLifeOS.Domain.Models;
using Microsoft.EntityFrameworkCore;

namespace CampusLifeOS.Infrastructure.Persistence.Repositories;

public class BusPassRepository : IBusPassRepository
{
    private readonly IApplicationDbContext _context;
    private readonly ICurrentUserService _currentUserService;

    public BusPassRepository(IApplicationDbContext context, ICurrentUserService currentUserService)
    {
        _context = context;
        _currentUserService = currentUserService;
    }

    public async Task<BusPass?> GetByIdAsync(Guid id, CancellationToken cancellationToken)
    {
        return await _context.Set<BusPass>().FirstOrDefaultAsync(x => x.Id == id, cancellationToken);
    }

    public async Task<BusPass?> GetByPassNumberAsync(string passNumber, CancellationToken cancellationToken)
    {
        return await _context.Set<BusPass>().FirstOrDefaultAsync(x => x.PassNumber == passNumber, cancellationToken);
    }

    public async Task<BusPass?> GetByStudentIdAsync(Guid studentId, CancellationToken cancellationToken)
    {
        return await _context.Set<BusPass>()
            .Where(x => x.StudentId == studentId && x.Status == Domain.Enumerations.PassStatus.Active)
            .OrderByDescending(x => x.CreatedAt)
            .FirstOrDefaultAsync(cancellationToken);
    }

    public async Task<(IReadOnlyList<BusPass> Items, int TotalCount)> GetAllAsync(BusPassSearchParams parameters, CancellationToken cancellationToken)
    {
        var query = _context.Set<BusPass>().AsQueryable();

        if (!string.IsNullOrWhiteSpace(parameters.SearchTerm))
        {
            var term = $"%{parameters.SearchTerm}%";
            query = query.Where(x => EF.Functions.ILike(x.PassNumber, term) || 
                                     EF.Functions.ILike(x.StudentName, term) ||
                                     EF.Functions.ILike(x.StudentEnrollmentNumber, term));
        }

        if (parameters.BusRouteId.HasValue)
        {
            query = query.Where(x => x.BusRouteId == parameters.BusRouteId.Value);
        }

        if (parameters.Status.HasValue)
        {
            query = query.Where(x => x.Status == parameters.Status.Value);
        }

        var totalCount = await query.CountAsync(cancellationToken);

        // Sorting logic mock
        query = parameters.SortDescending
            ? query.OrderByDescending(x => x.CreatedAt)
            : query.OrderBy(x => x.CreatedAt);

        var items = await query
            .Skip((parameters.PageNumber - 1) * parameters.PageSize)
            .Take(parameters.PageSize)
            .ToListAsync(cancellationToken);

        return (items, totalCount);
    }

    public async Task<string> GetNextPassNumberAsync(int year, CancellationToken cancellationToken)
    {
        var count = await _context.Set<BusPass>().CountAsync(x => x.CreatedAt.Year == year, cancellationToken);
        var nextSeq = count + 1;
        return $"BUS-{year}-{nextSeq:D5}";
    }

    public async Task AddAsync(BusPass pass, CancellationToken cancellationToken)
    {
        pass.CreatedBy = _currentUserService.UserId;
        pass.CreatedAt = DateTime.UtcNow;
        await _context.Set<BusPass>().AddAsync(pass, cancellationToken);
    }

    public Task UpdateAsync(BusPass pass, CancellationToken cancellationToken)
    {
        pass.UpdatedBy = _currentUserService.UserId;
        pass.UpdatedAt = DateTime.UtcNow;
        _context.Set<BusPass>().Update(pass);
        return Task.CompletedTask;
    }
}
