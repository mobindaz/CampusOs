using System;
using System.Collections.Generic;
using System.Threading;
using System.Threading.Tasks;
using CampusLifeOS.Domain.Entities.Exams;
using CampusLifeOS.Domain.Models;

namespace CampusLifeOS.Domain.Interfaces;

public interface IExamRepository
{
    Task<Exam?> GetByIdAsync(Guid id, CancellationToken cancellationToken, bool includeResults = false);
    Task<(IReadOnlyList<Exam> Items, int TotalCount)> GetAllAsync(ExamSearchParams searchParams, CancellationToken cancellationToken);
    Task<IReadOnlyList<Exam>> GetAllForExportAsync(ExamSearchParams searchParams, CancellationToken cancellationToken);
    Task AddAsync(Exam exam, CancellationToken cancellationToken);
    Task UpdateAsync(Exam exam, CancellationToken cancellationToken);
    Task<bool> SoftDeleteAsync(Guid id, CancellationToken cancellationToken);
}
