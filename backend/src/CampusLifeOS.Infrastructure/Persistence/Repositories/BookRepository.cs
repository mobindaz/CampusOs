using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading;
using System.Threading.Tasks;
using CampusLifeOS.Domain.Entities.Library;
using CampusLifeOS.Domain.Interfaces;
using CampusLifeOS.Domain.Models;
using Microsoft.EntityFrameworkCore;

namespace CampusLifeOS.Infrastructure.Persistence.Repositories;

public class BookRepository : IBookRepository
{
    private readonly DbContext _context;

    public BookRepository(DbContext context)
    {
        _context = context;
    }

    public async Task<Book?> GetByIdAsync(Guid id, CancellationToken cancellationToken = default)
    {
        return await _context.Set<Book>().FirstOrDefaultAsync(x => x.Id == id, cancellationToken);
    }

    public async Task<Book?> GetByIsbnAsync(string isbn, CancellationToken cancellationToken = default)
    {
        return await _context.Set<Book>().FirstOrDefaultAsync(x => x.ISBN == isbn, cancellationToken);
    }

    public async Task<(IReadOnlyList<Book> Items, int TotalCount)> GetAllAsync(BookSearchParams searchParams, CancellationToken cancellationToken = default)
    {
        var query = _context.Set<Book>().AsQueryable();

        if (!string.IsNullOrWhiteSpace(searchParams.SearchTerm))
        {
            var term = $""%{searchParams.SearchTerm}%"";
            query = query.Where(x => EF.Functions.Like(x.Title, term) || 
                                     EF.Functions.Like(x.Author, term) || 
                                     EF.Functions.Like(x.ISBN, term) || 
                                     EF.Functions.Like(x.Publisher, term));
        }

        if (searchParams.Category.HasValue)
            query = query.Where(x => x.Category == searchParams.Category.Value);
            
        if (searchParams.Status.HasValue)
            query = query.Where(x => x.Status == searchParams.Status.Value);
            
        if (searchParams.IsAvailableOnly == true)
            query = query.Where(x => x.AvailableCopies > 0);

        var totalCount = await query.CountAsync(cancellationToken);

        query = searchParams.SortBy switch
        {
            ""Title"" => searchParams.SortDescending ? query.OrderByDescending(x => x.Title) : query.OrderBy(x => x.Title),
            ""PublishYear"" => searchParams.SortDescending ? query.OrderByDescending(x => x.PublishYear) : query.OrderBy(x => x.PublishYear),
            _ => searchParams.SortDescending ? query.OrderByDescending(x => x.Title) : query.OrderBy(x => x.Title)
        };

        var items = await query.Skip((searchParams.PageNumber - 1) * searchParams.PageSize).Take(searchParams.PageSize).ToListAsync(cancellationToken);
        
        return (items, totalCount);
    }

    public async Task<IReadOnlyList<Book>> GetAllForExportAsync(BookSearchParams searchParams, CancellationToken cancellationToken = default)
    {
        var query = _context.Set<Book>().AsQueryable();
        return await query.ToListAsync(cancellationToken);
    }

    public Task AddAsync(Book book, CancellationToken cancellationToken = default)
    {
        _context.Set<Book>().Add(book);
        return Task.CompletedTask;
    }

    public Task UpdateAsync(Book book, CancellationToken cancellationToken = default)
    {
        _context.Set<Book>().Update(book);
        return Task.CompletedTask;
    }

    public async Task<bool> SoftDeleteAsync(Guid id, CancellationToken cancellationToken = default)
    {
        var book = await GetByIdAsync(id, cancellationToken);
        if (book == null) return false;
        
        book.SoftDelete();
        _context.Set<Book>().Update(book);
        return true;
    }

    public async Task<bool> ExistsWithIsbnAsync(string isbn, CancellationToken cancellationToken = default, Guid? excludeId = null)
    {
        var query = _context.Set<Book>().Where(x => x.ISBN == isbn);
        if (excludeId.HasValue)
            query = query.Where(x => x.Id != excludeId.Value);
            
        return await query.AnyAsync(cancellationToken);
    }
}
