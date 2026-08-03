using System;
using System.Collections.Generic;
using System.Threading;
using System.Threading.Tasks;
using CampusLifeOS.Domain.Entities.Departments;
using CampusLifeOS.Domain.Models;

namespace CampusLifeOS.Domain.Interfaces;

public interface IDepartmentRepository
{
    Task<Department?> GetByIdAsync(Guid id, CancellationToken cancellationToken, bool includePrograms = false);
    Task<Department?> GetByCodeAsync(string code, CancellationToken cancellationToken);
    Task<(IReadOnlyList<Department> Items, int TotalCount)> GetAllAsync(DepartmentSearchParams parameters, CancellationToken cancellationToken);
    Task<IReadOnlyList<Department>> GetAllForExportAsync(DepartmentSearchParams parameters, CancellationToken cancellationToken);
    Task AddAsync(Department department, CancellationToken cancellationToken);
    Task UpdateAsync(Department department, CancellationToken cancellationToken);
    Task<bool> SoftDeleteAsync(Guid id, CancellationToken cancellationToken);
    Task<DepartmentStatsModel> GetStatsAsync(CancellationToken cancellationToken);
}
