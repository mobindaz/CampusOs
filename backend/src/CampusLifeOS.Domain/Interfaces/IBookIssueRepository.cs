using System;
using System.Collections.Generic;
using System.Threading;
using System.Threading.Tasks;
using CampusLifeOS.Domain.Entities.Library;
using CampusLifeOS.Domain.Models;

namespace CampusLifeOS.Domain.Interfaces;

public interface IBookIssueRepository
{
    Task<BookIssue?> GetByIdAsync(Guid id, CancellationToken cancellationToken = default);
    Task<(IReadOnlyList<BookIssue> Items, int TotalCount)> GetAllAsync(BookIssueSearchParams searchParams, CancellationToken cancellationToken = default);
    Task<IReadOnlyList<BookIssue>> GetActiveByBorrowerIdAsync(Guid borrowerId, CancellationToken cancellationToken = default);
    Task<IReadOnlyList<BookIssue>> GetOverdueIssuesAsync(CancellationToken cancellationToken = default);
    Task AddAsync(BookIssue issue, CancellationToken cancellationToken = default);
    Task UpdateAsync(BookIssue issue, CancellationToken cancellationToken = default);
    Task<LibraryStatsModel> GetStatsAsync(CancellationToken cancellationToken = default);
}
