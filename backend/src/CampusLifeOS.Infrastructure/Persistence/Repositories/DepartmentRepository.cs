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

public class DepartmentRepository(ApplicationDbContext dbContext) : IDepartmentRepository
{
    public async Task<Department?> GetByIdAsync(Guid id, CancellationToken cancellationToken, bool includePrograms = false)
    {
        var query = dbContext.Set<Department>().AsQueryable();
        if (includePrograms)
        {
            query = query.Include(d => d.Programs);
        }
        return await query.FirstOrDefaultAsync(d => d.Id == id, cancellationToken);
    }

    public async Task<Department?> GetByCodeAsync(string code, CancellationToken cancellationToken)
    {
        return await dbContext.Set<Department>().FirstOrDefaultAsync(d => d.Code == code, cancellationToken);
    }

    public async Task<(IReadOnlyList<Department> Items, int TotalCount)> GetAllAsync(DepartmentSearchParams parameters, CancellationToken cancellationToken)
    {
        var query = dbContext.Set<Department>().AsQueryable();

        if (!string.IsNullOrWhiteSpace(parameters.SearchTerm))
        {
            var searchTerm = $"%{parameters.SearchTerm}%";
            query = query.Where(d => 
                EF.Functions.ILike(d.Code, searchTerm) || 
                EF.Functions.ILike(d.Name, searchTerm) || 
                (d.HeadOfDepartmentName != null && EF.Functions.ILike(d.HeadOfDepartmentName, searchTerm)) || 
                EF.Functions.ILike(d.BuildingName, searchTerm));
        }

        if (parameters.Status.HasValue)
        {
            query = query.Where(d => d.Status == parameters.Status.Value);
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

    public async Task<IReadOnlyList<Department>> GetAllForExportAsync(DepartmentSearchParams parameters, CancellationToken cancellationToken)
    {
        var query = dbContext.Set<Department>().AsQueryable();

        if (!string.IsNullOrWhiteSpace(parameters.SearchTerm))
        {
            var searchTerm = $"%{parameters.SearchTerm}%";
            query = query.Where(d => 
                EF.Functions.ILike(d.Code, searchTerm) || 
                EF.Functions.ILike(d.Name, searchTerm) || 
                (d.HeadOfDepartmentName != null && EF.Functions.ILike(d.HeadOfDepartmentName, searchTerm)) || 
                EF.Functions.ILike(d.BuildingName, searchTerm));
        }

        if (parameters.Status.HasValue)
        {
            query = query.Where(d => d.Status == parameters.Status.Value);
        }

        query = parameters.SortDescending
            ? query.OrderByDescending(e => EF.Property<object>(e, parameters.SortBy))
            : query.OrderBy(e => EF.Property<object>(e, parameters.SortBy));

        return await query.ToListAsync(cancellationToken);
    }

    public async Task AddAsync(Department department, CancellationToken cancellationToken)
    {
        await dbContext.Set<Department>().AddAsync(department, cancellationToken);
    }

    public Task UpdateAsync(Department department, CancellationToken cancellationToken)
    {
        dbContext.Set<Department>().Update(department);
        return Task.CompletedTask;
    }

    public async Task<bool> SoftDeleteAsync(Guid id, CancellationToken cancellationToken)
    {
        var department = await dbContext.Set<Department>().FindAsync([id], cancellationToken: cancellationToken);
        if (department == null) return false;

        department.SoftDelete();
        dbContext.Set<Department>().Update(department);
        return true;
    }

    public async Task<DepartmentStatsModel> GetStatsAsync(CancellationToken cancellationToken)
    {
        var totalDepartments = await dbContext.Set<Department>().CountAsync(cancellationToken);
        var totalPrograms = await dbContext.Set<CourseProgram>().CountAsync(cancellationToken);
        
        var totalFaculty = await dbContext.Set<Department>().SumAsync(d => d.TotalFaculty, cancellationToken);
        var totalStudents = await dbContext.Set<Department>().SumAsync(d => d.TotalStudents, cancellationToken);
        
        var programsByLevel = await dbContext.Set<CourseProgram>()
            .GroupBy(p => p.DegreeLevel)
            .Select(g => new { Level = g.Key.ToString(), Count = g.Count() })
            .ToDictionaryAsync(x => x.Level, x => x.Count, cancellationToken);

        return new DepartmentStatsModel
        {
            TotalDepartments = totalDepartments,
            TotalPrograms = totalPrograms,
            TotalFacultyCount = totalFaculty,
            TotalEnrolledStudents = totalStudents,
            ProgramLevelDistribution = programsByLevel
        };
    }
}
