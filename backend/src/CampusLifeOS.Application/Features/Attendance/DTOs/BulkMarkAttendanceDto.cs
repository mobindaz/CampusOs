using System;
using System.Collections.Generic;
using CampusLifeOS.Domain.Enumerations;

namespace CampusLifeOS.Application.Features.Attendance.DTOs;

public record BulkMarkAttendanceDto
{
    public Guid DepartmentId { get; init; }
    public Guid CourseId { get; init; }
    public string CourseCode { get; init; } = string.Empty;
    public string CourseName { get; init; } = string.Empty;
    public string Section { get; init; } = string.Empty;
    public string AcademicYear { get; init; } = string.Empty;
    public DateOnly Date { get; init; }
    public AttendanceType Type { get; init; }
    public List<StudentAttendanceItemDto> Students { get; init; } = [];
}
