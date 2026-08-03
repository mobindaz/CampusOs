using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading;
using System.Threading.Tasks;
using CampusLifeOS.Domain.Entities.Exams;
using CampusLifeOS.Domain.Interfaces;
using CampusLifeOS.Domain.Models;
using Microsoft.EntityFrameworkCore;

namespace CampusLifeOS.Infrastructure.Persistence.Repositories;

public class ExamRepository(ApplicationDbContext context) : IExamRepository
{
    public async Task<Exam?> GetByIdAsync(Guid id, CancellationToken cancellationToken, bool includeResults = false)
    {
        var query = context.Set<Exam>().AsQueryable();

        if (includeResults)
        {
            query = query.Include(x => x.Results);
        }

        return await query.FirstOrDefaultAsync(x => x.Id == id, cancellationToken);
    }

    public async Task<(IReadOnlyList<Exam> Items, int TotalCount)> GetAllAsync(ExamSearchParams searchParams, CancellationToken cancellationToken)
    {
        var query = BuildQuery(searchParams);

        var totalCount = await query.CountAsync(cancellationToken);

        var items = await query
            .OrderByDescending(x => x.ExamDate)
            .Skip((searchParams.PageNumber - 1) * searchParams.PageSize)
            .Take(searchParams.PageSize)
            .ToListAsync(cancellationToken);

        return (items, totalCount);
    }

    public async Task<IReadOnlyList<Exam>> GetAllForExportAsync(ExamSearchParams searchParams, CancellationToken cancellationToken)
    {
        var query = BuildQuery(searchParams);
        return await query.OrderByDescending(x => x.ExamDate).ToListAsync(cancellationToken);
    }

    public async Task AddAsync(Exam exam, CancellationToken cancellationToken)
    {
        await context.Set<Exam>().AddAsync(exam, cancellationToken);
    }

    public Task UpdateAsync(Exam exam, CancellationToken cancellationToken)
    {
        context.Set<Exam>().Update(exam);
        return Task.CompletedTask;
    }

    public async Task<bool> SoftDeleteAsync(Guid id, CancellationToken cancellationToken)
    {
        var exam = await context.Set<Exam>().FindAsync(new object[] { id }, cancellationToken);
        if (exam == null) return false;

        exam.SoftDelete();
        return true;
    }

    private IQueryable<Exam> BuildQuery(ExamSearchParams searchParams)
    {
        var query = context.Set<Exam>().AsQueryable();

        if (!string.IsNullOrWhiteSpace(searchParams.SearchTerm))
        {
            var term = $"%{searchParams.SearchTerm}%";
            query = query.Where(x => EF.Functions.ILike(x.Title, term) || 
                                     EF.Functions.ILike(x.CourseCode, term) || 
                                     EF.Functions.ILike(x.CourseName, term) ||
                                     EF.Functions.ILike(x.Venue, term));
        }

        if (searchParams.DepartmentId.HasValue)
            query = query.Where(x => x.DepartmentId == searchParams.DepartmentId);

        if (searchParams.CourseId.HasValue)
            query = query.Where(x => x.CourseId == searchParams.CourseId);

        if (searchParams.Semester.HasValue)
            query = query.Where(x => x.Semester == searchParams.Semester);

        if (!string.IsNullOrWhiteSpace(searchParams.AcademicYear))
            query = query.Where(x => x.AcademicYear == searchParams.AcademicYear);

        if (searchParams.ExamType.HasValue)
            query = query.Where(x => x.ExamType == searchParams.ExamType);

        if (searchParams.Status.HasValue)
            query = query.Where(x => x.Status == searchParams.Status);

        if (searchParams.ExamDateFrom.HasValue)
            query = query.Where(x => x.ExamDate >= searchParams.ExamDateFrom);

        if (searchParams.ExamDateTo.HasValue)
            query = query.Where(x => x.ExamDate <= searchParams.ExamDateTo);

        return query;
    }
}
