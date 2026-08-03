using System;
using System.Collections.Generic;
using System.Threading;
using System.Threading.Tasks;
using CampusLifeOS.Domain.Entities.Library;
using CampusLifeOS.Domain.Models;

namespace CampusLifeOS.Domain.Interfaces;

public interface IBookRepository
{
    Task<Book?> GetByIdAsync(Guid id, CancellationToken cancellationToken = default);
    Task<Book?> GetByIsbnAsync(string isbn, CancellationToken cancellationToken = default);
    Task<(IReadOnlyList<Book> Items, int TotalCount)> GetAllAsync(BookSearchParams searchParams, CancellationToken cancellationToken = default);
    Task<IReadOnlyList<Book>> GetAllForExportAsync(BookSearchParams searchParams, CancellationToken cancellationToken = default);
    Task AddAsync(Book book, CancellationToken cancellationToken = default);
    Task UpdateAsync(Book book, CancellationToken cancellationToken = default);
    Task<bool> SoftDeleteAsync(Guid id, CancellationToken cancellationToken = default);
    Task<bool> ExistsWithIsbnAsync(string isbn, CancellationToken cancellationToken = default, Guid? excludeId = null);
}
