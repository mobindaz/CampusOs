using System;
using System.Collections.Generic;
using System.Threading;
using System.Threading.Tasks;
using CampusLifeOS.Domain.Entities.Events;

namespace CampusLifeOS.Domain.Interfaces;

public interface IEventRegistrationRepository
{
    Task<EventRegistration?> GetByIdAsync(Guid id, CancellationToken cancellationToken);
    Task<IReadOnlyList<EventRegistration>> GetByEventIdAsync(Guid eventId, CancellationToken cancellationToken);
    Task<IReadOnlyList<EventRegistration>> GetByStudentIdAsync(Guid studentId, CancellationToken cancellationToken);
    Task<bool> ExistsByStudentAndEventAsync(Guid studentId, Guid eventId, CancellationToken cancellationToken);
    Task AddAsync(EventRegistration entity, CancellationToken cancellationToken);
    Task UpdateAsync(EventRegistration entity, CancellationToken cancellationToken);
    Task<int> GetRegistrationCountByEventAsync(Guid eventId, CancellationToken cancellationToken);
}
