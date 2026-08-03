using System;
using CampusLifeOS.Domain.Enumerations;

namespace CampusLifeOS.Application.Features.Attendance.DTOs;

public record AttendanceRecordDto
{
    public Guid Id { get; init; }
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
    public string StatusLabel { get; init; } = string.Empty;
    public AttendanceType Type { get; init; }
    public string TypeLabel { get; init; } = string.Empty;
    public Guid MarkedByUserId { get; init; }
    public string MarkedByName { get; init; } = string.Empty;
    public string? Remarks { get; init; }
    public TimeOnly? TimeIn { get; init; }
    public TimeOnly? TimeOut { get; init; }
    public DateTime CreatedAt { get; init; }
}
