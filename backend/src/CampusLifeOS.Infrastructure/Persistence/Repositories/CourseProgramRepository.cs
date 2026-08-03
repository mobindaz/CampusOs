using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading;
using System.Threading.Tasks;
using CampusLifeOS.Domain.Entities.Departments;
using CampusLifeOS.Domain.Interfaces;
using CampusLifeOS.Domain.Models;
using CampusLifeOS.Infrastructure.Persistence;
using Microsoft.EntityFrameworkCore;

namespace CampusLifeOS.Infrastructure.Persistence.Repositories;

public class CourseProgramRepository(ApplicationDbContext dbContext) : ICourseProgramRepository
{
    public async Task<CourseProgram?> GetByIdAsync(Guid id, CancellationToken cancellationToken)
    {
        return await dbContext.Set<CourseProgram>().FirstOrDefaultAsync(p => p.Id == id, cancellationToken);
    }

    public async Task<IReadOnlyList<CourseProgram>> GetByDepartmentIdAsync(Guid departmentId, CancellationToken cancellationToken)
    {
        return await dbContext.Set<CourseProgram>()
            .Where(p => p.DepartmentId == departmentId)
            .ToListAsync(cancellationToken);
    }

    public async Task<(IReadOnlyList<CourseProgram> Items, int TotalCount)> GetAllAsync(ProgramSearchParams parameters, CancellationToken cancellationToken)
    {
        var query = dbContext.Set<CourseProgram>().AsQueryable();

        if (!string.IsNullOrWhiteSpace(parameters.SearchTerm))
        {
            var searchTerm = $"%{parameters.SearchTerm}%";
            query = query.Where(p => 
                EF.Functions.ILike(p.ProgramCode, searchTerm) || 
                EF.Functions.ILike(p.ProgramName, searchTerm));
        }

        if (parameters.DepartmentId.HasValue)
        {
            query = query.Where(p => p.DepartmentId == parameters.DepartmentId.Value);
        }

        if (parameters.DegreeLevel.HasValue)
        {
            query = query.Where(p => p.DegreeLevel == parameters.DegreeLevel.Value);
        }

        if (parameters.Status.HasValue)
        {
            query = query.Where(p => p.Status == parameters.Status.Value);
        }

        var totalCount = await query.CountAsync(cancellationToken);

        query = parameters.SortDescending
            ? query.OrderByDescending(e => EF.Property<object>(e, parameters.SortBy))
            : query.OrderBy(e => EF.Property<object>(e, parameters.SortBy));

        var items = await query
            .Skip((parameters.PageNumber - 1) * parameters.PageSize)
            .Take(parameters.PageSize)
            .ToListAsync(cancellationToken);

        return (items, totalCount);
    }

    public async Task AddAsync(CourseProgram program, CancellationToken cancellationToken)
    {
        await dbContext.Set<CourseProgram>().AddAsync(program, cancellationToken);
    }

    public Task UpdateAsync(CourseProgram program, CancellationToken cancellationToken)
    {
        dbContext.Set<CourseProgram>().Update(program);
        return Task.CompletedTask;
    }
}
