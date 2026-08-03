using System;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Domain.Enumerations;
using MediatR;

namespace CampusLifeOS.Application.Features.Attendance.Queries.ExportAttendance;

public record ExportAttendanceQuery : IRequest<Result<byte[]>>
{
    public string Format { get; init; } = "excel";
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
}
