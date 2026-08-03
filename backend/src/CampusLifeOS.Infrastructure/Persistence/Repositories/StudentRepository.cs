using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading;
using System.Threading.Tasks;
using CampusLifeOS.Domain.Entities.Students;
using CampusLifeOS.Domain.Enumerations;
using CampusLifeOS.Domain.Interfaces;
using CampusLifeOS.Domain.Models;
using Microsoft.EntityFrameworkCore;

namespace CampusLifeOS.Infrastructure.Persistence.Repositories;

public class StudentRepository : IStudentRepository
{
    private readonly ApplicationDbContext _dbContext;
    private readonly DbSet<Student> _students;

    public StudentRepository(ApplicationDbContext dbContext)
    {
        _dbContext = dbContext;
        _students = _dbContext.Set<Student>();
    }

    public async Task<Student?> GetByIdAsync(Guid id, CancellationToken cancellationToken, bool includeDocuments = false)
    {
        var query = _students.AsQueryable();
        if (includeDocuments)
        {
            query = query.Include(s => s.Documents);
        }
        return await query.FirstOrDefaultAsync(s => s.Id == id, cancellationToken);
    }

    public async Task<Student?> GetByEnrollmentNumberAsync(string enrollmentNumber, CancellationToken cancellationToken)
    {
        return await _students.FirstOrDefaultAsync(s => s.EnrollmentNumber == enrollmentNumber, cancellationToken);
    }

    public async Task<Student?> GetByEmailAsync(string email, CancellationToken cancellationToken)
    {
        return await _students.FirstOrDefaultAsync(s => s.Email == email, cancellationToken);
    }

    public async Task<(IReadOnlyList<Student> Items, int TotalCount)> GetAllAsync(StudentSearchParams searchParams, CancellationToken cancellationToken)
    {
        var query = BuildQuery(searchParams);

        var totalCount = await query.CountAsync(cancellationToken);

        var items = await query
            .Skip((searchParams.PageNumber - 1) * searchParams.PageSize)
            .Take(searchParams.PageSize)
            .ToListAsync(cancellationToken);

        return (items, totalCount);
    }

    public async Task<IReadOnlyList<Student>> GetAllForExportAsync(StudentSearchParams searchParams, CancellationToken cancellationToken)
    {
        var query = BuildQuery(searchParams);
        return await query.Take(10000).ToListAsync(cancellationToken);
    }

    private IQueryable<Student> BuildQuery(StudentSearchParams searchParams)
    {
        var query = _students.AsQueryable();

        if (!string.IsNullOrWhiteSpace(searchParams.SearchTerm))
        {
            var term = $"%{searchParams.SearchTerm}%";
            query = query.Where(s =>
                EF.Functions.ILike(s.FirstName, term) ||
                EF.Functions.ILike(s.LastName, term) ||
                EF.Functions.ILike(s.Email, term) ||
                EF.Functions.ILike(s.EnrollmentNumber, term) ||
                EF.Functions.ILike(s.PhoneNumber, term));
        }

        if (searchParams.DepartmentId.HasValue)
            query = query.Where(s => s.DepartmentId == searchParams.DepartmentId);
        if (searchParams.Status.HasValue)
            query = query.Where(s => s.Status == searchParams.Status);
        if (searchParams.Gender.HasValue)
            query = query.Where(s => s.Gender == searchParams.Gender);
        if (searchParams.Semester.HasValue)
            query = query.Where(s => s.Semester == searchParams.Semester);
        if (!string.IsNullOrWhiteSpace(searchParams.AcademicYear))
            query = query.Where(s => s.AcademicYear == searchParams.AcademicYear);
        if (searchParams.AdmissionType.HasValue)
            query = query.Where(s => s.AdmissionType == searchParams.AdmissionType);
        if (searchParams.Category.HasValue)
            query = query.Where(s => s.Category == searchParams.Category);
        if (searchParams.IsHostelResident.HasValue)
            query = query.Where(s => s.IsHostelResident == searchParams.IsHostelResident);
        if (searchParams.IsTransportUser.HasValue)
            query = query.Where(s => s.IsTransportUser == searchParams.IsTransportUser);
        if (searchParams.AdmissionDateFrom.HasValue)
            query = query.Where(s => s.AdmissionDate >= searchParams.AdmissionDateFrom);
        if (searchParams.AdmissionDateTo.HasValue)
            query = query.Where(s => s.AdmissionDate <= searchParams.AdmissionDateTo);

        query = searchParams.SortBy.ToLower() switch
        {
            "firstname" => searchParams.SortDescending ? query.OrderByDescending(s => s.FirstName) : query.OrderBy(s => s.FirstName),
            "lastname" => searchParams.SortDescending ? query.OrderByDescending(s => s.LastName) : query.OrderBy(s => s.LastName),
            "admissiondate" => searchParams.SortDescending ? query.OrderByDescending(s => s.AdmissionDate) : query.OrderBy(s => s.AdmissionDate),
            "semester" => searchParams.SortDescending ? query.OrderByDescending(s => s.Semester) : query.OrderBy(s => s.Semester),
            _ => searchParams.SortDescending ? query.OrderByDescending(s => s.EnrollmentNumber) : query.OrderBy(s => s.EnrollmentNumber)
        };

        return query;
    }

    public async Task<string> GetNextEnrollmentNumberAsync(int year, CancellationToken cancellationToken)
    {
        var startOfYear = new DateOnly(year, 1, 1);
        var endOfYear = new DateOnly(year, 12, 31);

        var count = await _students.CountAsync(s => s.AdmissionDate >= startOfYear && s.AdmissionDate <= endOfYear, cancellationToken);
        return $"STU-{year}-{(count + 1):D4}";
    }

    public async Task AddAsync(Student student, CancellationToken cancellationToken)
    {
        await _students.AddAsync(student, cancellationToken);
    }

    public Task UpdateAsync(Student student, CancellationToken cancellationToken)
    {
        _students.Update(student);
        return Task.CompletedTask;
    }

    public async Task<bool> SoftDeleteAsync(Guid id, CancellationToken cancellationToken)
    {
        var student = await GetByIdAsync(id, cancellationToken);
        if (student == null) return false;

        student.SoftDelete(Guid.Empty); // Using empty Guid if User isn't available at this level
        _students.Update(student);
        return true;
    }

    public async Task<bool> ExistsWithEmailAsync(string email, CancellationToken cancellationToken, Guid? excludeId = null)
    {
        var query = _students.Where(s => s.Email == email);
        if (excludeId.HasValue)
        {
            query = query.Where(s => s.Id != excludeId.Value);
        }
        return await query.AnyAsync(cancellationToken);
    }

    public async Task<bool> ExistsWithEnrollmentNumberAsync(string number, CancellationToken cancellationToken)
    {
        return await _students.AnyAsync(s => s.EnrollmentNumber == number, cancellationToken);
    }

    public async Task<int> GetCountByDepartmentAsync(Guid departmentId, CancellationToken cancellationToken)
    {
        return await _students.CountAsync(s => s.DepartmentId == departmentId, cancellationToken);
    }

    public async Task<int> GetCountByStatusAsync(StudentStatus status, CancellationToken cancellationToken)
    {
        return await _students.CountAsync(s => s.Status == status, cancellationToken);
    }
}
