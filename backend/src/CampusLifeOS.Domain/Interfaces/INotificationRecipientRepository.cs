using System;
using System.Collections.Generic;
using System.Threading;
using System.Threading.Tasks;
using CampusLifeOS.Domain.Entities.Notifications;
using CampusLifeOS.Domain.Models;

namespace CampusLifeOS.Domain.Interfaces;

public interface INotificationRecipientRepository
{
    Task<(IReadOnlyList<NotificationRecipient> Items, int TotalCount)> GetByUserIdAsync(Guid userId, NotificationRecipientSearchParams searchParams, CancellationToken cancellationToken = default);
    Task<int> GetUnreadCountByUserAsync(Guid userId, CancellationToken cancellationToken = default);
    Task<NotificationRecipient?> GetByIdAsync(Guid id, CancellationToken cancellationToken = default);
    Task AddAsync(NotificationRecipient recipient, CancellationToken cancellationToken = default);
    Task AddRangeAsync(IEnumerable<NotificationRecipient> recipients, CancellationToken cancellationToken = default);
    Task UpdateAsync(NotificationRecipient recipient, CancellationToken cancellationToken = default);
    Task<int> MarkAllAsReadByUserAsync(Guid userId, CancellationToken cancellationToken = default);
}
