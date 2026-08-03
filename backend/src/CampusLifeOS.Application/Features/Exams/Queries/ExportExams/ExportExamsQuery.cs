using System;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Domain.Enumerations;
using MediatR;

namespace CampusLifeOS.Application.Features.Exams.Queries.ExportExams;

public record ExportExamsQuery : IRequest<Result<byte[]>>
{
    public string Format { get; init; } = "excel";
    public string? SearchTerm { get; init; }
    public Guid? DepartmentId { get; init; }
    public Guid? CourseId { get; init; }
    public int? Semester { get; init; }
    public string? AcademicYear { get; init; }
    public ExamType? ExamType { get; init; }
    public ExamStatus? Status { get; init; }
    public DateOnly? ExamDateFrom { get; init; }
    public DateOnly? ExamDateTo { get; init; }
}
