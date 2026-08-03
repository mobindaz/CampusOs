using System;
using CampusLifeOS.Domain.Enumerations;

namespace CampusLifeOS.Domain.Models;

public record StudentSearchParams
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
    public DateOnly? AdmissionDateFrom { get; init; }
    public DateOnly? AdmissionDateTo { get; init; }
    
    public int PageNumber { get; init; } = 1;
    public int PageSize { get; init; } = 20;
    
    public string SortBy { get; init; } = "EnrollmentNumber";
    public bool SortDescending { get; init; } = false;
}
