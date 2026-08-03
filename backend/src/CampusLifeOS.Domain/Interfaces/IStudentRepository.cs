using System;
using System.Collections.Generic;
using System.Threading;
using System.Threading.Tasks;
using CampusLifeOS.Domain.Entities.Students;
using CampusLifeOS.Domain.Enumerations;
using CampusLifeOS.Domain.Models;

namespace CampusLifeOS.Domain.Interfaces;

public interface IStudentRepository
{
    Task<Student?> GetByIdAsync(Guid id, CancellationToken cancellationToken, bool includeDocuments = false);
    Task<Student?> GetByEnrollmentNumberAsync(string enrollmentNumber, CancellationToken cancellationToken);
    Task<Student?> GetByEmailAsync(string email, CancellationToken cancellationToken);
    Task<(IReadOnlyList<Student> Items, int TotalCount)> GetAllAsync(StudentSearchParams searchParams, CancellationToken cancellationToken);
    Task<string> GetNextEnrollmentNumberAsync(int year, CancellationToken cancellationToken);
    Task AddAsync(Student student, CancellationToken cancellationToken);
    Task UpdateAsync(Student student, CancellationToken cancellationToken);
    Task<bool> SoftDeleteAsync(Guid id, CancellationToken cancellationToken);
    Task<bool> ExistsWithEmailAsync(string email, CancellationToken cancellationToken, Guid? excludeId = null);
    Task<bool> ExistsWithEnrollmentNumberAsync(string number, CancellationToken cancellationToken);
    Task<IReadOnlyList<Student>> GetAllForExportAsync(StudentSearchParams searchParams, CancellationToken cancellationToken);
    Task<int> GetCountByDepartmentAsync(Guid departmentId, CancellationToken cancellationToken);
    Task<int> GetCountByStatusAsync(StudentStatus status, CancellationToken cancellationToken);
}
