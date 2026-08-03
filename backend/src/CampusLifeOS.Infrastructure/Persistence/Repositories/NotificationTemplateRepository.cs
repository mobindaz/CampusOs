using System;
using System.Collections.Generic;
using System.Threading;
using System.Threading.Tasks;
using CampusLifeOS.Domain.Entities.Notifications;
using CampusLifeOS.Domain.Interfaces;
using Microsoft.EntityFrameworkCore;

namespace CampusLifeOS.Infrastructure.Persistence.Repositories;

public class NotificationTemplateRepository : INotificationTemplateRepository
{
    private readonly DbContext _context;

    public NotificationTemplateRepository(DbContext context)
    {
        _context = context;
    }

    public Task<NotificationTemplate?> GetByIdAsync(Guid id, CancellationToken cancellationToken = default)
    {
        return _context.Set<NotificationTemplate>().FirstOrDefaultAsync(x => x.Id == id, cancellationToken);
    }

    public Task<NotificationTemplate?> GetByTemplateCodeAsync(string code, CancellationToken cancellationToken = default)
    {
        return _context.Set<NotificationTemplate>().FirstOrDefaultAsync(x => x.TemplateCode == code, cancellationToken);
    }

    public async Task<IReadOnlyList<NotificationTemplate>> GetAllAsync(CancellationToken cancellationToken = default)
    {
        return await _context.Set<NotificationTemplate>().ToListAsync(cancellationToken);
    }

    public async Task AddAsync(NotificationTemplate template, CancellationToken cancellationToken = default)
    {
        await _context.Set<NotificationTemplate>().AddAsync(template, cancellationToken);
    }

    public Task UpdateAsync(NotificationTemplate template, CancellationToken cancellationToken = default)
    {
        _context.Set<NotificationTemplate>().Update(template);
        return Task.CompletedTask;
    }
}
