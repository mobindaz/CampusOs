using System;
using System.Collections.Generic;
using System.Threading;
using System.Threading.Tasks;
using CampusLifeOS.Domain.Entities.Exams;
using CampusLifeOS.Domain.Models;

namespace CampusLifeOS.Domain.Interfaces;

public interface IExamResultRepository
{
    Task<ExamResult?> GetByIdAsync(Guid id, CancellationToken cancellationToken);
    Task<IReadOnlyList<ExamResult>> GetByExamIdAsync(Guid examId, CancellationToken cancellationToken);
    Task<IReadOnlyList<ExamResult>> GetByStudentIdAsync(Guid studentId, CancellationToken cancellationToken);
    Task<ReportCardModel> GetStudentReportCardAsync(Guid studentId, string? academicYear, CancellationToken cancellationToken);
    Task<(IReadOnlyList<ExamResult> Items, int TotalCount)> GetAllAsync(ExamResultSearchParams searchParams, CancellationToken cancellationToken);
    Task AddAsync(ExamResult result, CancellationToken cancellationToken);
    Task AddRangeAsync(IEnumerable<ExamResult> results, CancellationToken cancellationToken);
    Task UpdateAsync(ExamResult result, CancellationToken cancellationToken);
    Task<ExamStatsModel> GetStatsAsync(Guid? examId, Guid? departmentId, CancellationToken cancellationToken);
}
