using System;
using System.Collections.Generic;
using System.Threading;
using System.Threading.Tasks;
using CampusLifeOS.Domain.Entities.Teachers;

namespace CampusLifeOS.Domain.Interfaces;

public interface ITeacherDocumentRepository
{
    Task AddAsync(TeacherDocument doc, CancellationToken cancellationToken);
    Task<IReadOnlyList<TeacherDocument>> GetByTeacherIdAsync(Guid teacherId, CancellationToken cancellationToken);
    Task<TeacherDocument?> GetByIdAsync(Guid id, CancellationToken cancellationToken);
    Task<bool> DeleteAsync(Guid id, CancellationToken cancellationToken);
}
