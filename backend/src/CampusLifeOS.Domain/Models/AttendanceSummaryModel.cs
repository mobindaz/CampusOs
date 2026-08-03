using System;

namespace CampusLifeOS.Domain.Models;

/// <summary>
/// Summary model for a student's attendance.
/// </summary>
public record AttendanceSummaryModel
{
    public Guid StudentId { get; init; }
    public string StudentEnrollmentNumber { get; init; } = string.Empty;
    public string StudentName { get; init; } = string.Empty;
    public Guid CourseId { get; init; }
    public string CourseCode { get; init; } = string.Empty;
    public string CourseName { get; init; } = string.Empty;
    public int TotalClasses { get; init; }
    public int PresentCount { get; init; }
    public int AbsentCount { get; init; }
    public int LateCount { get; init; }
    public int ExcusedCount { get; init; }
    public double AttendancePercentage { get; init; }
}
