using System;
using CampusLifeOS.Domain.Enumerations;

namespace CampusLifeOS.Application.Features.Attendance.DTOs;

public record StudentAttendanceItemDto
{
    public Guid StudentId { get; init; }
    public string StudentEnrollmentNumber { get; init; } = string.Empty;
    public string StudentName { get; init; } = string.Empty;
    public AttendanceStatus Status { get; init; }
    public string? Remarks { get; init; }
    public TimeOnly? TimeIn { get; init; }
    public TimeOnly? TimeOut { get; init; }
}
