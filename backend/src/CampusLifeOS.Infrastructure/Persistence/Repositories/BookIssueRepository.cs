using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading;
using System.Threading.Tasks;
using CampusLifeOS.Domain.Entities.Library;
using CampusLifeOS.Domain.Enumerations;
using CampusLifeOS.Domain.Interfaces;
using CampusLifeOS.Domain.Models;
using Microsoft.EntityFrameworkCore;

namespace CampusLifeOS.Infrastructure.Persistence.Repositories;

public class BookIssueRepository : IBookIssueRepository
{
    private readonly DbContext _context;

    public BookIssueRepository(DbContext context)
    {
        _context = context;
    }

    public async Task<BookIssue?> GetByIdAsync(Guid id, CancellationToken cancellationToken = default)
    {
        return await _context.Set<BookIssue>().FirstOrDefaultAsync(x => x.Id == id, cancellationToken);
    }

    public async Task<(IReadOnlyList<BookIssue> Items, int TotalCount)> GetAllAsync(BookIssueSearchParams searchParams, CancellationToken cancellationToken = default)
    {
        var query = _context.Set<BookIssue>().AsQueryable();

        if (!string.IsNullOrWhiteSpace(searchParams.SearchTerm))
        {
            var term = $""%{searchParams.SearchTerm}%"";
            query = query.Where(x => EF.Functions.Like(x.BookTitle, term) || 
                                     EF.Functions.Like(x.BorrowerName, term) || 
                                     EF.Functions.Like(x.ISBN, term));
        }

        if (searchParams.BorrowerId.HasValue)
            query = query.Where(x => x.BorrowerId == searchParams.BorrowerId.Value);

        if (searchParams.BookId.HasValue)
            query = query.Where(x => x.BookId == searchParams.BookId.Value);

        if (searchParams.Status.HasValue)
            query = query.Where(x => x.Status == searchParams.Status.Value);
            
        if (searchParams.IsOverdueOnly == true)
            query = query.Where(x => x.Status == BorrowStatus.Issued && DateTime.UtcNow > x.DueDate);

        var totalCount = await query.CountAsync(cancellationToken);

        query = searchParams.SortBy switch
        {
            ""IssueDate"" => searchParams.SortDescending ? query.OrderByDescending(x => x.IssueDate) : query.OrderBy(x => x.IssueDate),
            ""DueDate"" => searchParams.SortDescending ? query.OrderByDescending(x => x.DueDate) : query.OrderBy(x => x.DueDate),
            _ => searchParams.SortDescending ? query.OrderByDescending(x => x.IssueDate) : query.OrderBy(x => x.IssueDate)
        };

        var items = await query.Skip((searchParams.PageNumber - 1) * searchParams.PageSize).Take(searchParams.PageSize).ToListAsync(cancellationToken);
        
        return (items, totalCount);
    }

    public async Task<IReadOnlyList<BookIssue>> GetActiveByBorrowerIdAsync(Guid borrowerId, CancellationToken cancellationToken = default)
    {
        return await _context.Set<BookIssue>()
            .Where(x => x.BorrowerId == borrowerId && x.Status == BorrowStatus.Issued)
            .ToListAsync(cancellationToken);
    }

    public async Task<IReadOnlyList<BookIssue>> GetOverdueIssuesAsync(CancellationToken cancellationToken = default)
    {
        var now = DateTime.UtcNow;
        return await _context.Set<BookIssue>()
            .Where(x => x.Status == BorrowStatus.Issued && x.DueDate < now)
            .ToListAsync(cancellationToken);
    }

    public Task AddAsync(BookIssue issue, CancellationToken cancellationToken = default)
    {
        _context.Set<BookIssue>().Add(issue);
        return Task.CompletedTask;
    }

    public Task UpdateAsync(BookIssue issue, CancellationToken cancellationToken = default)
    {
        _context.Set<BookIssue>().Update(issue);
        return Task.CompletedTask;
    }

    public async Task<LibraryStatsModel> GetStatsAsync(CancellationToken cancellationToken = default)
    {
        var totalBooks = await _context.Set<Book>().CountAsync(cancellationToken);
        var books = await _context.Set<Book>().ToListAsync(cancellationToken);
        var totalCopies = books.Sum(x => x.TotalCopies);
        var availableCopies = books.Sum(x => x.AvailableCopies);

        var issues = await _context.Set<BookIssue>().ToListAsync(cancellationToken);
        var totalIssued = issues.Count(x => x.Status == BorrowStatus.Issued);
        
        var now = DateTime.UtcNow;
        var totalOverdue = issues.Count(x => x.Status == BorrowStatus.Issued && x.DueDate < now);
        
        var totalFineCollected = issues.Where(x => x.IsFinePaid).Sum(x => x.FineAmount);

        var categoryBreakdown = books.GroupBy(x => x.Category)
                                     .ToDictionary(g => g.Key.ToString(), g => g.Count());

        return new LibraryStatsModel
        {
            TotalBooks = totalBooks,
            TotalCopies = totalCopies,
            AvailableCopies = availableCopies,
            TotalIssued = totalIssued,
            TotalOverdue = totalOverdue,
            TotalFineCollected = totalFineCollected,
            CategoryBreakdown = categoryBreakdown
        };
    }
}
