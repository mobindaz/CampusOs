using System;
using CampusLifeOS.Domain.Enumerations;

namespace CampusLifeOS.Domain.Models;

/// <summary>
/// Parameters for searching and filtering attendance records.
/// </summary>
public record AttendanceSearchParams
{
    public string? SearchTerm { get; init; }
    public Guid? StudentId { get; init; }
    public Guid? DepartmentId { get; init; }
    public Guid? CourseId { get; init; }
    public string? Section { get; init; }
    public string? AcademicYear { get; init; }
    public AttendanceStatus? Status { get; init; }
    public AttendanceType? Type { get; init; }
    public DateOnly? DateFrom { get; init; }
    public DateOnly? DateTo { get; init; }
    public bool? IsShortageOnly { get; init; }
    public int PageNumber { get; init; } = 1;
    public int PageSize { get; init; } = 20;
    public string SortBy { get; init; } = "Date";
    public bool SortDescending { get; init; } = true;
}
