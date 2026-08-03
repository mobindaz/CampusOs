using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading;
using System.Threading.Tasks;
using Microsoft.EntityFrameworkCore;
using CampusLifeOS.Domain.Entities.Events;
using CampusLifeOS.Domain.Enumerations;
using CampusLifeOS.Domain.Interfaces;
using CampusLifeOS.Domain.Models;

namespace CampusLifeOS.Infrastructure.Persistence.Repositories;

// NOTE: This assumes ApplicationDbContext is available. Using DbContext as a generic base.
public class CampusEventRepository(DbContext context) : ICampusEventRepository
{
    private readonly DbSet<CampusEvent> _dbSet = context.Set<CampusEvent>();

    public async Task<CampusEvent?> GetByIdAsync(Guid id, CancellationToken cancellationToken, bool includeRegistrations = false)
    {
        var query = _dbSet.AsQueryable();
        if (includeRegistrations) query = query.Include(x => x.Registrations);
        return await query.FirstOrDefaultAsync(x => x.Id == id, cancellationToken);
    }

    public async Task<CampusEvent?> GetByEventCodeAsync(string code, CancellationToken cancellationToken)
        => await _dbSet.FirstOrDefaultAsync(x => x.EventCode == code, cancellationToken);

    public async Task<(IReadOnlyList<CampusEvent> Items, int TotalCount)> GetAllAsync(EventSearchParams p, CancellationToken cancellationToken)
    {
        var query = _dbSet.AsQueryable();

        if (!string.IsNullOrEmpty(p.SearchTerm))
            query = query.Where(x => EF.Functions.ILike(x.Title, $"%{p.SearchTerm}%") || EF.Functions.ILike(x.EventCode, $"%{p.SearchTerm}%") || EF.Functions.ILike(x.Venue, $"%{p.SearchTerm}%"));

        if (p.EventType.HasValue) query = query.Where(x => x.EventType == p.EventType.Value);
        if (p.Status.HasValue) query = query.Where(x => x.Status == p.Status.Value);
        if (p.DepartmentId.HasValue) query = query.Where(x => x.DepartmentId == p.DepartmentId.Value);
        if (p.IsOnline.HasValue) query = query.Where(x => x.IsOnline == p.IsOnline.Value);
        if (p.DateFrom.HasValue) query = query.Where(x => x.StartDateTime >= p.DateFrom.Value);
        if (p.DateTo.HasValue) query = query.Where(x => x.EndDateTime <= p.DateTo.Value);

        var total = await query.CountAsync(cancellationToken);

        query = p.SortBy.ToLower() switch
        {
            "title" => p.SortDescending ? query.OrderByDescending(x => x.Title) : query.OrderBy(x => x.Title),
            "startdatetime" => p.SortDescending ? query.OrderByDescending(x => x.StartDateTime) : query.OrderBy(x => x.StartDateTime),
            _ => query.OrderByDescending(x => x.StartDateTime)
        };

        var items = await query.Skip((p.PageNumber - 1) * p.PageSize).Take(p.PageSize).ToListAsync(cancellationToken);
        return (items, total);
    }

    public async Task<IReadOnlyList<CampusEvent>> GetAllForExportAsync(EventSearchParams p, CancellationToken cancellationToken)
    {
        var (items, _) = await GetAllAsync(p with { PageNumber = 1, PageSize = int.MaxValue }, cancellationToken);
        return items;
    }

    public async Task<string> GetNextEventCodeAsync(int year, CancellationToken cancellationToken)
    {
        var prefix = $"EVT-{year}-";
        var lastCode = await _dbSet
            .Where(x => x.EventCode.StartsWith(prefix))
            .OrderByDescending(x => x.EventCode)
            .Select(x => x.EventCode)
            .FirstOrDefaultAsync(cancellationToken);

        int seq = 1;
        if (lastCode != null)
        {
            var numPart = lastCode.Substring(prefix.Length);
            if (int.TryParse(numPart, out var lastSeq)) seq = lastSeq + 1;
        }
        return $"{prefix}{seq:D5}";
    }

    public async Task AddAsync(CampusEvent entity, CancellationToken cancellationToken) => await _dbSet.AddAsync(entity, cancellationToken);
    
    public Task UpdateAsync(CampusEvent entity, CancellationToken cancellationToken)
    {
        _dbSet.Update(entity);
        return Task.CompletedTask;
    }

    public async Task<bool> SoftDeleteAsync(Guid id, CancellationToken cancellationToken)
    {
        var e = await _dbSet.FindAsync([id], cancellationToken);
        if (e == null) return false;
        e.SoftDelete();
        _dbSet.Update(e);
        return true;
    }

    public async Task<IReadOnlyList<CampusEvent>> GetUpcomingEventsAsync(int count, CancellationToken cancellationToken)
    {
        return await _dbSet
            .Where(x => x.Status == EventStatus.Published && x.StartDateTime > DateTime.UtcNow)
            .OrderBy(x => x.StartDateTime)
            .Take(count)
            .ToListAsync(cancellationToken);
    }

    public async Task<EventStatsModel> GetStatsAsync(CancellationToken cancellationToken)
    {
        var total = await _dbSet.CountAsync(cancellationToken);
        var upcoming = await _dbSet.CountAsync(x => x.Status == EventStatus.Published && x.StartDateTime > DateTime.UtcNow, cancellationToken);
        var ongoing = await _dbSet.CountAsync(x => x.Status == EventStatus.Ongoing, cancellationToken);
        var completed = await _dbSet.CountAsync(x => x.Status == EventStatus.Completed, cancellationToken);
        var totalRegs = await context.Set<EventRegistration>().CountAsync(x => x.Status != RegistrationStatus.Cancelled, cancellationToken);
        
        var attended = await context.Set<EventRegistration>().CountAsync(x => x.Status == RegistrationStatus.Attended, cancellationToken);
        decimal avg = totalRegs > 0 ? (decimal)attended / totalRegs * 100 : 0;

        return new EventStatsModel(total, upcoming, ongoing, completed, totalRegs, avg);
    }
}
