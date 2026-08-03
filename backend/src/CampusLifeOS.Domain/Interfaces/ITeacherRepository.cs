using System;
using System.Collections.Generic;
using System.Threading;
using System.Threading.Tasks;
using CampusLifeOS.Domain.Entities.Teachers;
using CampusLifeOS.Domain.Enumerations;
using CampusLifeOS.Domain.Models;

namespace CampusLifeOS.Domain.Interfaces;

public interface ITeacherRepository
{
    Task<Teacher?> GetByIdAsync(Guid id, CancellationToken cancellationToken, bool includeDetails = false);
    Task<Teacher?> GetByEmployeeCodeAsync(string code, CancellationToken cancellationToken);
    Task<Teacher?> GetByEmailAsync(string email, CancellationToken cancellationToken);
    Task<(IReadOnlyList<Teacher> Items, int TotalCount)> GetAllAsync(TeacherSearchParams parameters, CancellationToken cancellationToken);
    Task<string> GetNextEmployeeCodeAsync(int year, CancellationToken cancellationToken);
    Task AddAsync(Teacher teacher, CancellationToken cancellationToken);
    Task UpdateAsync(Teacher teacher, CancellationToken cancellationToken);
    Task<bool> SoftDeleteAsync(Guid id, CancellationToken cancellationToken);
    Task<bool> ExistsWithEmailAsync(string email, CancellationToken cancellationToken, Guid? excludeId = null);
    Task<IReadOnlyList<Teacher>> GetAllForExportAsync(TeacherSearchParams parameters, CancellationToken cancellationToken);
    Task<int> GetCountByDepartmentAsync(Guid departmentId, CancellationToken cancellationToken);
    Task<int> GetCountByStatusAsync(TeacherStatus status, CancellationToken cancellationToken);
}
