using System;

namespace CampusLifeOS.Domain.Models;

/// <summary>
/// Model representing a student with attendance shortage.
/// </summary>
public record AttendanceShortageModel
{
    public Guid StudentId { get; init; }
    public string StudentEnrollmentNumber { get; init; } = string.Empty;
    public string StudentName { get; init; } = string.Empty;
    public string DepartmentName { get; init; } = string.Empty;
    public string Section { get; init; } = string.Empty;
    public string CourseCode { get; init; } = string.Empty;
    public string CourseName { get; init; } = string.Empty;
    public int TotalClasses { get; init; }
    public int AttendedClasses { get; init; }
    public double Percentage { get; init; }
}
