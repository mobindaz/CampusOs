using System;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Students.DTOs;
using CampusLifeOS.Domain.Enumerations;
using MediatR;

namespace CampusLifeOS.Application.Features.Students.Queries.GetStudents;

public record GetStudentsQuery : IRequest<Result<PaginatedList<StudentListItemDto>>>
{
    public string? SearchTerm { get; init; }
    public Guid? DepartmentId { get; init; }
    public StudentStatus? Status { get; init; }
    public Gender? Gender { get; init; }
    public int? Semester { get; init; }
    public string? AcademicYear { get; init; }
    public AdmissionType? AdmissionType { get; init; }
    public Category? Category { get; init; }
    public bool? IsHostelResident { get; init; }
    public bool? IsTransportUser { get; init; }
    
    public int PageNumber { get; init; } = 1;
    public int PageSize { get; init; } = 20;
    
    public string SortBy { get; init; } = "EnrollmentNumber";
    public bool SortDescending { get; init; } = false;
}
