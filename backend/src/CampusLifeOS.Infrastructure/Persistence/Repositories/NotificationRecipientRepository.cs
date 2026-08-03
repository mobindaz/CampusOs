using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading;
using System.Threading.Tasks;
using CampusLifeOS.Domain.Entities.Notifications;
using CampusLifeOS.Domain.Interfaces;
using CampusLifeOS.Domain.Models;
using Microsoft.EntityFrameworkCore;

namespace CampusLifeOS.Infrastructure.Persistence.Repositories;

public class NotificationRecipientRepository : INotificationRecipientRepository
{
    private readonly DbContext _context;

    public NotificationRecipientRepository(DbContext context)
    {
        _context = context;
    }

    public async Task<(IReadOnlyList<NotificationRecipient> Items, int TotalCount)> GetByUserIdAsync(Guid userId, NotificationRecipientSearchParams searchParams, CancellationToken cancellationToken = default)
    {
        var query = _context.Set<NotificationRecipient>().Include(x => x.Notification).Where(x => x.UserId == userId);
        
        if (searchParams.IsRead.HasValue) query = query.Where(x => x.IsRead == searchParams.IsRead);
        if (searchParams.IsArchived.HasValue) query = query.Where(x => x.IsArchived == searchParams.IsArchived);

        var total = await query.CountAsync(cancellationToken);
        query = query.OrderByDescending(x => x.CreatedAt);
        var items = await query.Skip((searchParams.PageNumber - 1) * searchParams.PageSize).Take(searchParams.PageSize).ToListAsync(cancellationToken);
        
        return (items, total);
    }

    public Task<int> GetUnreadCountByUserAsync(Guid userId, CancellationToken cancellationToken = default)
    {
        return _context.Set<NotificationRecipient>().CountAsync(x => x.UserId == userId && !x.IsRead, cancellationToken);
    }

    public Task<NotificationRecipient?> GetByIdAsync(Guid id, CancellationToken cancellationToken = default)
    {
        return _context.Set<NotificationRecipient>().FirstOrDefaultAsync(x => x.Id == id, cancellationToken);
    }

    public async Task AddAsync(NotificationRecipient recipient, CancellationToken cancellationToken = default)
    {
        await _context.Set<NotificationRecipient>().AddAsync(recipient, cancellationToken);
    }

    public async Task AddRangeAsync(IEnumerable<NotificationRecipient> recipients, CancellationToken cancellationToken = default)
    {
        await _context.Set<NotificationRecipient>().AddRangeAsync(recipients, cancellationToken);
    }

    public Task UpdateAsync(NotificationRecipient recipient, CancellationToken cancellationToken = default)
    {
        _context.Set<NotificationRecipient>().Update(recipient);
        return Task.CompletedTask;
    }

    public async Task<int> MarkAllAsReadByUserAsync(Guid userId, CancellationToken cancellationToken = default)
    {
        var unread = await _context.Set<NotificationRecipient>().Where(x => x.UserId == userId && !x.IsRead).ToListAsync(cancellationToken);
        foreach (var item in unread)
        {
            item.MarkAsRead();
        }
        return unread.Count;
    }
}
