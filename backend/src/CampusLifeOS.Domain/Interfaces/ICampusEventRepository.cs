using System;
using System.Collections.Generic;
using System.Threading;
using System.Threading.Tasks;
using CampusLifeOS.Domain.Entities.Events;
using CampusLifeOS.Domain.Models;

namespace CampusLifeOS.Domain.Interfaces;

public interface ICampusEventRepository
{
    Task<CampusEvent?> GetByIdAsync(Guid id, CancellationToken cancellationToken, bool includeRegistrations = false);
    Task<CampusEvent?> GetByEventCodeAsync(string code, CancellationToken cancellationToken);
    Task<(IReadOnlyList<CampusEvent> Items, int TotalCount)> GetAllAsync(EventSearchParams searchParams, CancellationToken cancellationToken);
    Task<IReadOnlyList<CampusEvent>> GetAllForExportAsync(EventSearchParams searchParams, CancellationToken cancellationToken);
    Task<string> GetNextEventCodeAsync(int year, CancellationToken cancellationToken);
    Task AddAsync(CampusEvent entity, CancellationToken cancellationToken);
    Task UpdateAsync(CampusEvent entity, CancellationToken cancellationToken);
    Task<bool> SoftDeleteAsync(Guid id, CancellationToken cancellationToken);
    Task<IReadOnlyList<CampusEvent>> GetUpcomingEventsAsync(int count, CancellationToken cancellationToken);
    Task<EventStatsModel> GetStatsAsync(CancellationToken cancellationToken);
}
