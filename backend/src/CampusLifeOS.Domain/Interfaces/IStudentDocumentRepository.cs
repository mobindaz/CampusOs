using System;
using System.Collections.Generic;
using System.Threading;
using System.Threading.Tasks;
using CampusLifeOS.Domain.Entities.Students;

namespace CampusLifeOS.Domain.Interfaces;

public interface IStudentDocumentRepository
{
    Task AddAsync(StudentDocument doc, CancellationToken cancellationToken);
    Task<IReadOnlyList<StudentDocument>> GetByStudentIdAsync(Guid studentId, CancellationToken cancellationToken);
    Task<StudentDocument?> GetByIdAsync(Guid id, CancellationToken cancellationToken);
    Task<bool> DeleteAsync(Guid id, CancellationToken cancellationToken);
}
