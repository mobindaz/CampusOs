using System;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Exams.DTOs;
using CampusLifeOS.Domain.Enumerations;
using MediatR;

namespace CampusLifeOS.Application.Features.Exams.Queries.GetExams;

public record GetExamsQuery : IRequest<Result<PaginatedList<ExamListItemDto>>>
{
    public string? SearchTerm { get; init; }
    public Guid? DepartmentId { get; init; }
    public Guid? CourseId { get; init; }
    public int? Semester { get; init; }
    public string? AcademicYear { get; init; }
    public ExamType? ExamType { get; init; }
    public ExamStatus? Status { get; init; }
    public DateOnly? ExamDateFrom { get; init; }
    public DateOnly? ExamDateTo { get; init; }
    public int PageNumber { get; init; } = 1;
    public int PageSize { get; init; } = 20;
    public string SortBy { get; init; } = "ExamDate";
    public bool SortDescending { get; init; } = true;
}
