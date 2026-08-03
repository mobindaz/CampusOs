using System;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Domain.Enumerations;
using MediatR;

namespace CampusLifeOS.Application.Features.Students.Queries.ExportStudents;

public record ExportStudentsQuery : IRequest<Result<byte[]>>
{
    public string ExportFormat { get; init; } = "excel"; // excel or pdf
    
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
    public string SortBy { get; init; } = "EnrollmentNumber";
    public bool SortDescending { get; init; } = false;
}
