using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading;
using System.Threading.Tasks;
using CampusLifeOS.Domain.Entities.Teachers;
using CampusLifeOS.Domain.Enumerations;
using CampusLifeOS.Domain.Interfaces;
using CampusLifeOS.Domain.Models;
using CampusLifeOS.Infrastructure.Persistence.Contexts;
using Microsoft.EntityFrameworkCore;

namespace CampusLifeOS.Infrastructure.Persistence.Repositories;

public class TeacherRepository(ApplicationDbContext context) : ITeacherRepository
{
    public async Task<Teacher?> GetByIdAsync(Guid id, CancellationToken cancellationToken, bool includeDetails = false)
    {
        var query = context.Set<Teacher>().AsQueryable();

        if (includeDetails)
        {
            query = query
                .Include(t => t.Subjects)
                .Include(t => t.Documents);
        }

        return await query.FirstOrDefaultAsync(t => t.Id == id, cancellationToken);
    }

    public async Task<Teacher?> GetByEmployeeCodeAsync(string code, CancellationToken cancellationToken)
    {
        return await context.Set<Teacher>()
            .FirstOrDefaultAsync(t => t.EmployeeCode == code, cancellationToken);
    }

    public async Task<Teacher?> GetByEmailAsync(string email, CancellationToken cancellationToken)
    {
        return await context.Set<Teacher>()
            .FirstOrDefaultAsync(t => t.Email == email, cancellationToken);
    }

    public async Task<(IReadOnlyList<Teacher> Items, int TotalCount)> GetAllAsync(TeacherSearchParams parameters, CancellationToken cancellationToken)
    {
        var query = context.Set<Teacher>().AsQueryable();

        if (!string.IsNullOrWhiteSpace(parameters.SearchTerm))
        {
            var searchTerm = $"%{parameters.SearchTerm}%";
            query = query.Where(t => 
                EF.Functions.ILike(t.FirstName, searchTerm) ||
                EF.Functions.ILike(t.LastName, searchTerm) ||
                EF.Functions.ILike(t.Email, searchTerm) ||
                EF.Functions.ILike(t.EmployeeCode, searchTerm) ||
                EF.Functions.ILike(t.PhoneNumber, searchTerm) ||
                EF.Functions.ILike(t.Specialization, searchTerm));
        }

        if (parameters.DepartmentId.HasValue)
            query = query.Where(t => t.DepartmentId == parameters.DepartmentId.Value);

        if (parameters.Status.HasValue)
            query = query.Where(t => t.Status == parameters.Status.Value);

        if (parameters.Designation.HasValue)
            query = query.Where(t => t.Designation == parameters.Designation.Value);

        if (parameters.Qualification.HasValue)
            query = query.Where(t => t.Qualification == parameters.Qualification.Value);

        if (parameters.EmploymentType.HasValue)
            query = query.Where(t => t.EmploymentType == parameters.EmploymentType.Value);

        if (parameters.Gender.HasValue)
            query = query.Where(t => t.Gender == parameters.Gender.Value);

        var totalCount = await query.CountAsync(cancellationToken);

        // Sorting
        query = parameters.SortBy.ToLower() switch
        {
            "employeecode" => parameters.SortDescending ? query.OrderByDescending(t => t.EmployeeCode) : query.OrderBy(t => t.EmployeeCode),
            "firstname" => parameters.SortDescending ? query.OrderByDescending(t => t.FirstName) : query.OrderBy(t => t.FirstName),
            "joiningdate" => parameters.SortDescending ? query.OrderByDescending(t => t.JoiningDate) : query.OrderBy(t => t.JoiningDate),
            _ => parameters.SortDescending ? query.OrderByDescending(t => t.EmployeeCode) : query.OrderBy(t => t.EmployeeCode)
        };

        var items = await query
            .Skip((parameters.PageNumber - 1) * parameters.PageSize)
            .Take(parameters.PageSize)
            .ToListAsync(cancellationToken);

        return (items, totalCount);
    }

    public async Task<string> GetNextEmployeeCodeAsync(int year, CancellationToken cancellationToken)
    {
        var prefix = $"TCH-{year}-";
        
        var lastTeacher = await context.Set<Teacher>()
            .IgnoreQueryFilters()
            .Where(t => t.EmployeeCode.StartsWith(prefix))
            .OrderByDescending(t => t.EmployeeCode)
            .FirstOrDefaultAsync(cancellationToken);

        int nextSequence = 1;
        if (lastTeacher != null && int.TryParse(lastTeacher.EmployeeCode.Substring(prefix.Length), out var lastSequence))
        {
            nextSequence = lastSequence + 1;
        }

        return $"{prefix}{nextSequence:D4}";
    }

    public async Task AddAsync(Teacher teacher, CancellationToken cancellationToken)
    {
        await context.Set<Teacher>().AddAsync(teacher, cancellationToken);
    }

    public Task UpdateAsync(Teacher teacher, CancellationToken cancellationToken)
    {
        context.Set<Teacher>().Update(teacher);
        return Task.CompletedTask;
    }

    public async Task<bool> SoftDeleteAsync(Guid id, CancellationToken cancellationToken)
    {
        var teacher = await context.Set<Teacher>().FindAsync(new object[] { id }, cancellationToken);
        if (teacher == null)
            return false;

        teacher.SoftDelete();
        return true;
    }

    public async Task<bool> ExistsWithEmailAsync(string email, CancellationToken cancellationToken, Guid? excludeId = null)
    {
        var query = context.Set<Teacher>().Where(t => t.Email == email);
        
        if (excludeId.HasValue)
            query = query.Where(t => t.Id != excludeId.Value);

        return await query.AnyAsync(cancellationToken);
    }

    public async Task<IReadOnlyList<Teacher>> GetAllForExportAsync(TeacherSearchParams parameters, CancellationToken cancellationToken)
    {
        var query = context.Set<Teacher>().AsQueryable();
        
        // Similar filtering to GetAllAsync could be applied here
        if (parameters.DepartmentId.HasValue)
            query = query.Where(t => t.DepartmentId == parameters.DepartmentId.Value);

        return await query.ToListAsync(cancellationToken);
    }

    public async Task<int> GetCountByDepartmentAsync(Guid departmentId, CancellationToken cancellationToken)
    {
        return await context.Set<Teacher>().CountAsync(t => t.DepartmentId == departmentId, cancellationToken);
    }

    public async Task<int> GetCountByStatusAsync(TeacherStatus status, CancellationToken cancellationToken)
    {
        return await context.Set<Teacher>().CountAsync(t => t.Status == status, cancellationToken);
    }
}
