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

public class NotificationRepository : INotificationRepository
{
    private readonly DbContext _context;

    public NotificationRepository(DbContext context)
    {
        _context = context;
    }

    public async Task<Notification?> GetByIdAsync(Guid id, CancellationToken cancellationToken = default, bool includeRecipients = false)
    {
        var query = _context.Set<Notification>().AsQueryable();
        if (includeRecipients) query = query.Include(x => x.Recipients);
        return await query.FirstOrDefaultAsync(x => x.Id == id, cancellationToken);
    }

    public async Task<(IReadOnlyList<Notification> Items, int TotalCount)> GetAllAsync(NotificationSearchParams searchParams, CancellationToken cancellationToken = default)
    {
        var query = ApplyFilters(_context.Set<Notification>(), searchParams);
        var total = await query.CountAsync(cancellationToken);
        
        query = query.OrderByDescending(x => x.CreatedAt);
        
        var items = await query.Skip((searchParams.PageNumber - 1) * searchParams.PageSize).Take(searchParams.PageSize).ToListAsync(cancellationToken);
        return (items, total);
    }

    public async Task<IReadOnlyList<Notification>> GetAllForExportAsync(NotificationSearchParams searchParams, CancellationToken cancellationToken = default)
    {
        var query = ApplyFilters(_context.Set<Notification>(), searchParams);
        return await query.OrderByDescending(x => x.CreatedAt).ToListAsync(cancellationToken);
    }

    public async Task AddAsync(Notification notification, CancellationToken cancellationToken = default)
    {
        await _context.Set<Notification>().AddAsync(notification, cancellationToken);
    }

    public Task UpdateAsync(Notification notification, CancellationToken cancellationToken = default)
    {
        _context.Set<Notification>().Update(notification);
        return Task.CompletedTask;
    }

    public async Task<bool> SoftDeleteAsync(Guid id, CancellationToken cancellationToken = default)
    {
        var entity = await _context.Set<Notification>().FirstOrDefaultAsync(x => x.Id == id, cancellationToken);
        if (entity == null) return false;
        
        entity.SoftDelete();
        _context.Set<Notification>().Update(entity);
        return true;
    }

    public async Task<NotificationStatsModel> GetStatsAsync(CancellationToken cancellationToken = default)
    {
        var total = await _context.Set<Notification>().CountAsync(cancellationToken);
        var sentToday = await _context.Set<Notification>().CountAsync(x => x.SentAt != null && x.SentAt.Value.Date == DateTime.UtcNow.Date, cancellationToken);
        var unreadGlobal = await _context.Set<NotificationRecipient>().CountAsync(x => !x.IsRead, cancellationToken);
        var broadcasts = await _context.Set<Notification>().CountAsync(x => x.IsBroadcast, cancellationToken);
        
        var channelStats = await _context.Set<Notification>()
            .GroupBy(x => x.Channel)
            .Select(g => new { Channel = g.Key.ToString(), Count = g.Count() })
            .ToDictionaryAsync(x => x.Channel, x => x.Count, cancellationToken);
            
        var priorityStats = await _context.Set<Notification>()
            .GroupBy(x => x.Priority)
            .Select(g => new { Priority = g.Key.ToString(), Count = g.Count() })
            .ToDictionaryAsync(x => x.Priority, x => x.Count, cancellationToken);

        return new NotificationStatsModel(total, sentToday, unreadGlobal, broadcasts, channelStats, priorityStats);
    }
    
    private IQueryable<Notification> ApplyFilters(IQueryable<Notification> query, NotificationSearchParams searchParams)
    {
        if (!string.IsNullOrEmpty(searchParams.SearchTerm))
        {
            var term = $"%{searchParams.SearchTerm}%";
            query = query.Where(x => EF.Functions.ILike(x.Title, term) || EF.Functions.ILike(x.Message, term) || EF.Functions.ILike(x.SenderName, term));
        }
        
        if (searchParams.NotificationType.HasValue) query = query.Where(x => x.NotificationType == searchParams.NotificationType);
        if (searchParams.Priority.HasValue) query = query.Where(x => x.Priority == searchParams.Priority);
        if (searchParams.Channel.HasValue) query = query.Where(x => x.Channel == searchParams.Channel);
        if (searchParams.TargetType.HasValue) query = query.Where(x => x.TargetType == searchParams.TargetType);
        if (searchParams.SenderUserId.HasValue) query = query.Where(x => x.SenderUserId == searchParams.SenderUserId);
        
        if (searchParams.DateFrom.HasValue) query = query.Where(x => x.CreatedAt >= searchParams.DateFrom);
        if (searchParams.DateTo.HasValue) query = query.Where(x => x.CreatedAt <= searchParams.DateTo);
        
        return query;
    }
}
