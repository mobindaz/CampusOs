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

public class ExamResultRepository(ApplicationDbContext context) : IExamResultRepository
{
    public async Task<ExamResult?> GetByIdAsync(Guid id, CancellationToken cancellationToken)
    {
        return await context.Set<ExamResult>().FindAsync(new object[] { id }, cancellationToken);
    }

    public async Task<IReadOnlyList<ExamResult>> GetByExamIdAsync(Guid examId, CancellationToken cancellationToken)
    {
        return await context.Set<ExamResult>()
            .Where(x => x.ExamId == examId)
            .ToListAsync(cancellationToken);
    }

    public async Task<IReadOnlyList<ExamResult>> GetByStudentIdAsync(Guid studentId, CancellationToken cancellationToken)
    {
        return await context.Set<ExamResult>()
            .Include(x => x.Exam)
            .Where(x => x.StudentId == studentId)
            .ToListAsync(cancellationToken);
    }

    public async Task<ReportCardModel> GetStudentReportCardAsync(Guid studentId, string? academicYear, CancellationToken cancellationToken)
    {
        var query = context.Set<ExamResult>()
            .Include(x => x.Exam)
            .Where(x => x.StudentId == studentId && x.Exam.Status == Domain.Enumerations.ExamStatus.ResultsPublished);

        if (!string.IsNullOrWhiteSpace(academicYear))
        {
            query = query.Where(x => x.Exam.AcademicYear == academicYear);
        }

        var results = await query.ToListAsync(cancellationToken);

        if (!results.Any()) return null!;

        var firstResult = results.First();
        var departmentName = firstResult.Exam.DepartmentName;

        var items = results.Select(r => new ReportCardItemModel(
            r.Exam.CourseCode,
            r.Exam.CourseName,
            r.ExamTitle,
            r.Exam.ExamType,
            r.MarksObtained,
            r.MaxMarks,
            r.Grade,
            r.IsPassed
        )).ToList();

        var totalMarksObtained = results.Sum(r => r.MarksObtained);
        var totalMaxMarks = results.Sum(r => r.MaxMarks);
        var overallPercentage = totalMaxMarks > 0 ? (totalMarksObtained / totalMaxMarks) * 100 : 0;
        
        // Simplified GPA calculation based on percentage
        var overallGPA = overallPercentage / 20;

        return new ReportCardModel(
            studentId,
            firstResult.StudentEnrollmentNumber,
            firstResult.StudentName,
            departmentName,
            academicYear ?? results.First().Exam.AcademicYear,
            results.Count,
            totalMarksObtained,
            totalMaxMarks,
            overallPercentage,
            overallGPA,
            items
        );
    }

    public async Task<(IReadOnlyList<ExamResult> Items, int TotalCount)> GetAllAsync(ExamResultSearchParams searchParams, CancellationToken cancellationToken)
    {
        var query = context.Set<ExamResult>().Include(x => x.Exam).AsQueryable();

        if (!string.IsNullOrWhiteSpace(searchParams.SearchTerm))
        {
            var term = $"%{searchParams.SearchTerm}%";
            query = query.Where(x => EF.Functions.ILike(x.StudentName, term) || 
                                     EF.Functions.ILike(x.StudentEnrollmentNumber, term) ||
                                     EF.Functions.ILike(x.ExamTitle, term));
        }

        if (searchParams.ExamId.HasValue)
            query = query.Where(x => x.ExamId == searchParams.ExamId);

        if (searchParams.StudentId.HasValue)
            query = query.Where(x => x.StudentId == searchParams.StudentId);

        if (searchParams.DepartmentId.HasValue)
            query = query.Where(x => x.Exam.DepartmentId == searchParams.DepartmentId);

        if (searchParams.Grade.HasValue)
            query = query.Where(x => x.Grade == searchParams.Grade);

        if (searchParams.IsPassedOnly.HasValue)
            query = query.Where(x => x.IsPassed == searchParams.IsPassedOnly);

        var totalCount = await query.CountAsync(cancellationToken);

        var items = await query
            .OrderByDescending(x => x.MarksObtained)
            .Skip((searchParams.PageNumber - 1) * searchParams.PageSize)
            .Take(searchParams.PageSize)
            .ToListAsync(cancellationToken);

        return (items, totalCount);
    }

    public async Task AddAsync(ExamResult result, CancellationToken cancellationToken)
    {
        await context.Set<ExamResult>().AddAsync(result, cancellationToken);
    }

    public async Task AddRangeAsync(IEnumerable<ExamResult> results, CancellationToken cancellationToken)
    {
        await context.Set<ExamResult>().AddRangeAsync(results, cancellationToken);
    }

    public Task UpdateAsync(ExamResult result, CancellationToken cancellationToken)
    {
        context.Set<ExamResult>().Update(result);
        return Task.CompletedTask;
    }

    public async Task<ExamStatsModel> GetStatsAsync(Guid? examId, Guid? departmentId, CancellationToken cancellationToken)
    {
        var examQuery = context.Set<Exam>().AsQueryable();
        var resultQuery = context.Set<ExamResult>().AsQueryable();

        if (examId.HasValue)
        {
            examQuery = examQuery.Where(x => x.Id == examId);
            resultQuery = resultQuery.Where(x => x.ExamId == examId);
        }

        if (departmentId.HasValue)
        {
            examQuery = examQuery.Where(x => x.DepartmentId == departmentId);
            resultQuery = resultQuery.Where(x => x.Exam.DepartmentId == departmentId);
        }

        var totalExamsScheduled = await examQuery.CountAsync(cancellationToken);
        var totalResultsEntered = await resultQuery.CountAsync(cancellationToken);

        if (totalResultsEntered == 0)
        {
            return new ExamStatsModel(totalExamsScheduled, 0, 0, 0, 0, 0, new Dictionary<string, int>());
        }

        var totalPassed = await resultQuery.CountAsync(x => x.IsPassed, cancellationToken);
        var totalFailed = totalResultsEntered - totalPassed;
        var overallPassPercentage = (decimal)totalPassed / totalResultsEntered * 100;
        var averageMarksPercentage = await resultQuery.AverageAsync(x => x.Percentage, cancellationToken);

        var gradeDistribution = await resultQuery
            .GroupBy(x => x.Grade)
            .Select(g => new { Grade = g.Key.ToString(), Count = g.Count() })
            .ToDictionaryAsync(x => x.Grade, x => x.Count, cancellationToken);

        return new ExamStatsModel(
            totalExamsScheduled,
            totalResultsEntered,
            totalPassed,
            totalFailed,
            overallPassPercentage,
            (decimal)averageMarksPercentage,
            gradeDistribution
        );
    }
}
