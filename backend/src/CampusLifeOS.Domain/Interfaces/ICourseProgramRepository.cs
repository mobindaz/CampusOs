using System;
using System.Collections.Generic;
using System.Threading;
using System.Threading.Tasks;
using CampusLifeOS.Domain.Entities.Departments;
using CampusLifeOS.Domain.Models;

namespace CampusLifeOS.Domain.Interfaces;

public interface ICourseProgramRepository
{
    Task<CourseProgram?> GetByIdAsync(Guid id, CancellationToken cancellationToken);
    Task<IReadOnlyList<CourseProgram>> GetByDepartmentIdAsync(Guid departmentId, CancellationToken cancellationToken);
    Task<(IReadOnlyList<CourseProgram> Items, int TotalCount)> GetAllAsync(ProgramSearchParams parameters, CancellationToken cancellationToken);
    Task AddAsync(CourseProgram program, CancellationToken cancellationToken);
    Task UpdateAsync(CourseProgram program, CancellationToken cancellationToken);
}
