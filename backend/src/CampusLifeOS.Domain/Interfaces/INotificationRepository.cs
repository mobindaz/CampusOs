using System;
using System.Collections.Generic;
using System.Threading;
using System.Threading.Tasks;
using CampusLifeOS.Domain.Entities.Notifications;
using CampusLifeOS.Domain.Models;

namespace CampusLifeOS.Domain.Interfaces;

public interface INotificationRepository
{
    Task<Notification?> GetByIdAsync(Guid id, CancellationToken cancellationToken = default, bool includeRecipients = false);
    Task<(IReadOnlyList<Notification> Items, int TotalCount)> GetAllAsync(NotificationSearchParams searchParams, CancellationToken cancellationToken = default);
    Task<IReadOnlyList<Notification>> GetAllForExportAsync(NotificationSearchParams searchParams, CancellationToken cancellationToken = default);
    Task AddAsync(Notification notification, CancellationToken cancellationToken = default);
    Task UpdateAsync(Notification notification, CancellationToken cancellationToken = default);
    Task<bool> SoftDeleteAsync(Guid id, CancellationToken cancellationToken = default);
    Task<NotificationStatsModel> GetStatsAsync(CancellationToken cancellationToken = default);
}
