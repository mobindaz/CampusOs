using System;
using CampusLifeOS.Domain.Enumerations;

namespace CampusLifeOS.Application.Features.Attendance.DTOs;

public record MarkAttendanceDto
{
    public Guid StudentId { get; init; }
    public string StudentEnrollmentNumber { get; init; } = string.Empty;
    public string StudentName { get; init; } = string.Empty;
    public Guid DepartmentId { get; init; }
    public Guid CourseId { get; init; }
    public string CourseCode { get; init; } = string.Empty;
    public string CourseName { get; init; } = string.Empty;
    public string Section { get; init; } = string.Empty;
    public string AcademicYear { get; init; } = string.Empty;
    public DateOnly Date { get; init; }
    public AttendanceStatus Status { get; init; }
    public AttendanceType Type { get; init; }
    public string? Remarks { get; init; }
    public TimeOnly? TimeIn { get; init; }
    public TimeOnly? TimeOut { get; init; }
}
