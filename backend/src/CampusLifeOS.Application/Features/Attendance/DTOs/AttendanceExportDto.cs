using System;
using CampusLifeOS.Domain.Enumerations;

namespace CampusLifeOS.Application.Features.Attendance.DTOs;

public record AttendanceExportDto
{
    public DateOnly Date { get; init; }
    public string EnrollmentNumber { get; init; } = string.Empty;
    public string StudentName { get; init; } = string.Empty;
    public string Department { get; init; } = string.Empty;
    public string CourseCode { get; init; } = string.Empty;
    public string CourseName { get; init; } = string.Empty;
    public string Section { get; init; } = string.Empty;
    public AttendanceStatus Status { get; init; }
    public AttendanceType Type { get; init; }
    public string MarkedBy { get; init; } = string.Empty;
    public string? Remarks { get; init; }
    public TimeOnly? TimeIn { get; init; }
    public TimeOnly? TimeOut { get; init; }
}
