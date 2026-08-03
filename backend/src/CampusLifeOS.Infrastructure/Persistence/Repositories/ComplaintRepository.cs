using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading;
using System.Threading.Tasks;
using CampusLifeOS.Domain.Entities.Complaints;
using CampusLifeOS.Domain.Enumerations;
using CampusLifeOS.Domain.Interfaces;
using CampusLifeOS.Domain.Models;
using Microsoft.EntityFrameworkCore;

namespace CampusLifeOS.Infrastructure.Persistence.Repositories;

public class ComplaintRepository : IComplaintRepository
{
    private readonly DbContext _context;

    public ComplaintRepository(DbContext context)
    {
        _context = context;
    }

    public async Task<Complaint?> GetByIdAsync(Guid id, CancellationToken cancellationToken, bool includeComments = false)
    {
        var query = _context.Set<Complaint>().AsQueryable();
        
        if (includeComments)
        {
            query = query.Include(c => c.Comments);
        }

        return await query.FirstOrDefaultAsync(c => c.Id == id, cancellationToken);
    }

    public async Task<Complaint?> GetByTicketNumberAsync(string ticketNumber, CancellationToken cancellationToken)
    {
        return await _context.Set<Complaint>()
            .FirstOrDefaultAsync(c => c.TicketNumber == ticketNumber, cancellationToken);
    }

    public async Task<(IReadOnlyList<Complaint> Items, int TotalCount)> GetAllAsync(ComplaintSearchParams searchParams, CancellationToken cancellationToken)
    {
        var query = ApplyFilters(_context.Set<Complaint>().AsQueryable(), searchParams);

        var totalCount = await query.CountAsync(cancellationToken);

        query = ApplySorting(query, searchParams.SortBy, searchParams.SortDescending);

        var items = await query
            .Skip((searchParams.PageNumber - 1) * searchParams.PageSize)
            .Take(searchParams.PageSize)
            .ToListAsync(cancellationToken);

        return (items, totalCount);
    }

    public async Task<IReadOnlyList<Complaint>> GetAllForExportAsync(ComplaintSearchParams searchParams, CancellationToken cancellationToken)
    {
        var query = ApplyFilters(_context.Set<Complaint>().AsQueryable(), searchParams);
        query = ApplySorting(query, searchParams.SortBy, searchParams.SortDescending);
        
        return await query.ToListAsync(cancellationToken);
    }

    public async Task<IReadOnlyList<Complaint>> GetByComplainantIdAsync(Guid complainantId, CancellationToken cancellationToken)
    {
        return await _context.Set<Complaint>()
            .Where(c => c.ComplainantId == complainantId)
            .OrderByDescending(c => c.CreatedAt)
            .ToListAsync(cancellationToken);
    }

    public async Task<string> GetNextTicketNumberAsync(int year, CancellationToken cancellationToken)
    {
        var count = await _context.Set<Complaint>()
            .Where(c => c.CreatedAt.Year == year)
            .CountAsync(cancellationToken);

        return $"CMP-{year}-{(count + 1):D5}";
    }

    public async Task AddAsync(Complaint complaint, CancellationToken cancellationToken)
    {
        await _context.Set<Complaint>().AddAsync(complaint, cancellationToken);
    }

    public Task UpdateAsync(Complaint complaint, CancellationToken cancellationToken)
    {
        _context.Set<Complaint>().Update(complaint);
        return Task.CompletedTask;
    }

    public async Task<bool> SoftDeleteAsync(Guid id, CancellationToken cancellationToken)
    {
        var complaint = await _context.Set<Complaint>().FindAsync(new object[] { id }, cancellationToken);
        if (complaint == null)
            return false;

        complaint.SoftDelete();
        _context.Set<Complaint>().Update(complaint);
        return true;
    }

    public async Task<ComplaintStatsModel> GetStatsAsync(CancellationToken cancellationToken)
    {
        var all = await _context.Set<Complaint>().ToListAsync(cancellationToken);

        var resolved = all.Where(x => x.Status == ComplaintStatus.Resolved || x.Status == ComplaintStatus.Closed).ToList();
        
        double avgTime = 0;
        if (resolved.Any())
        {
            avgTime = resolved.Where(x => x.ResolvedAt.HasValue)
                              .Average(x => (x.ResolvedAt!.Value - x.CreatedAt).TotalHours);
        }

        var categories = all.GroupBy(x => x.Category)
                            .ToDictionary(g => g.Key.ToString(), g => g.Count());

        var priorities = all.GroupBy(x => x.Priority)
                            .ToDictionary(g => g.Key.ToString(), g => g.Count());

        return new ComplaintStatsModel(
            TotalComplaints: all.Count,
            OpenCount: all.Count(x => x.Status == ComplaintStatus.Open),
            InProgressCount: all.Count(x => x.Status == ComplaintStatus.InProgress),
            ResolvedCount: resolved.Count,
            RejectedCount: all.Count(x => x.Status == ComplaintStatus.Rejected),
            AvgResolutionTimeHours: avgTime,
            CategoryBreakdown: categories,
            PriorityBreakdown: priorities
        );
    }

    private IQueryable<Complaint> ApplyFilters(IQueryable<Complaint> query, ComplaintSearchParams searchParams)
    {
        if (!string.IsNullOrWhiteSpace(searchParams.SearchTerm))
        {
            var term = $"%{searchParams.SearchTerm}%";
            query = query.Where(c => 
                EF.Functions.ILike(c.TicketNumber, term) || 
                EF.Functions.ILike(c.Title, term) || 
                EF.Functions.ILike(c.ComplainantName, term));
        }

        if (searchParams.Category.HasValue)
            query = query.Where(c => c.Category == searchParams.Category.Value);

        if (searchParams.Priority.HasValue)
            query = query.Where(c => c.Priority == searchParams.Priority.Value);

        if (searchParams.Status.HasValue)
            query = query.Where(c => c.Status == searchParams.Status.Value);

        if (searchParams.ComplainantId.HasValue)
            query = query.Where(c => c.ComplainantId == searchParams.ComplainantId.Value);

        if (searchParams.AssignedToUserId.HasValue)
            query = query.Where(c => c.AssignedToUserId == searchParams.AssignedToUserId.Value);

        return query;
    }

    private IQueryable<Complaint> ApplySorting(IQueryable<Complaint> query, string sortBy, bool sortDescending)
    {
        return sortBy.ToLower() switch
        {
            "ticketnumber" => sortDescending ? query.OrderByDescending(c => c.TicketNumber) : query.OrderBy(c => c.TicketNumber),
            "title" => sortDescending ? query.OrderByDescending(c => c.Title) : query.OrderBy(c => c.Title),
            "status" => sortDescending ? query.OrderByDescending(c => c.Status) : query.OrderBy(c => c.Status),
            "priority" => sortDescending ? query.OrderByDescending(c => c.Priority) : query.OrderBy(c => c.Priority),
            _ => sortDescending ? query.OrderByDescending(c => c.CreatedAt) : query.OrderBy(c => c.CreatedAt)
        };
    }
}
