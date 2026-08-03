using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading;
using System.Threading.Tasks;
using Microsoft.EntityFrameworkCore;
using CampusLifeOS.Domain.Entities.Events;
using CampusLifeOS.Domain.Enumerations;
using CampusLifeOS.Domain.Interfaces;

namespace CampusLifeOS.Infrastructure.Persistence.Repositories;

public class EventRegistrationRepository(DbContext context) : IEventRegistrationRepository
{
    private readonly DbSet<EventRegistration> _dbSet = context.Set<EventRegistration>();

    public async Task<EventRegistration?> GetByIdAsync(Guid id, CancellationToken cancellationToken)
        => await _dbSet.FirstOrDefaultAsync(x => x.Id == id, cancellationToken);

    public async Task<IReadOnlyList<EventRegistration>> GetByEventIdAsync(Guid eventId, CancellationToken cancellationToken)
        => await _dbSet.Where(x => x.EventId == eventId).ToListAsync(cancellationToken);

    public async Task<IReadOnlyList<EventRegistration>> GetByStudentIdAsync(Guid studentId, CancellationToken cancellationToken)
        => await _dbSet.Where(x => x.StudentId == studentId).ToListAsync(cancellationToken);

    public async Task<bool> ExistsByStudentAndEventAsync(Guid studentId, Guid eventId, CancellationToken cancellationToken)
        => await _dbSet.AnyAsync(x => x.StudentId == studentId && x.EventId == eventId && x.Status != RegistrationStatus.Cancelled, cancellationToken);

    public async Task AddAsync(EventRegistration entity, CancellationToken cancellationToken)
        => await _dbSet.AddAsync(entity, cancellationToken);

    public Task UpdateAsync(EventRegistration entity, CancellationToken cancellationToken)
    {
        _dbSet.Update(entity);
        return Task.CompletedTask;
    }

    public async Task<int> GetRegistrationCountByEventAsync(Guid eventId, CancellationToken cancellationToken)
        => await _dbSet.CountAsync(x => x.EventId == eventId && x.Status != RegistrationStatus.Cancelled, cancellationToken);
}
