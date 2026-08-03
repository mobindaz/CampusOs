using System;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Exams.DTOs;
using CampusLifeOS.Domain.Enumerations;
using MediatR;

namespace CampusLifeOS.Application.Features.Exams.Queries.GetExamResults;

public record GetExamResultsQuery : IRequest<Result<PaginatedList<ExamResultDto>>>
{
    public string? SearchTerm { get; init; }
    public Guid? ExamId { get; init; }
    public Guid? StudentId { get; init; }
    public Guid? DepartmentId { get; init; }
    public Grade? Grade { get; init; }
    public bool? IsPassedOnly { get; init; }
    public int PageNumber { get; init; } = 1;
    public int PageSize { get; init; } = 20;
    public string SortBy { get; init; } = "MarksObtained";
    public bool SortDescending { get; init; } = true;
}
