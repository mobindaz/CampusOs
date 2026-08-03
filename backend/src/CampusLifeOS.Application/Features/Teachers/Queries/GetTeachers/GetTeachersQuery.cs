using System;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Teachers.DTOs;
using CampusLifeOS.Domain.Enumerations;
using MediatR;

namespace CampusLifeOS.Application.Features.Teachers.Queries.GetTeachers;

public record GetTeachersQuery : IRequest<Result<PaginatedList<TeacherListItemDto>>>
{
    public string? SearchTerm { get; init; }
    public Guid? DepartmentId { get; init; }
    public TeacherStatus? Status { get; init; }
    public Designation? Designation { get; init; }
    public Qualification? Qualification { get; init; }
    public EmploymentType? EmploymentType { get; init; }
    public Gender? Gender { get; init; }
    public int PageNumber { get; init; } = 1;
    public int PageSize { get; init; } = 20;
    public string SortBy { get; init; } = "EmployeeCode";
    public bool SortDescending { get; init; } = false;
}
