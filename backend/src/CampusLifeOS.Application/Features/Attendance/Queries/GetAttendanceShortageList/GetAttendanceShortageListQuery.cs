using System;
using System.Collections.Generic;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Attendance.DTOs;
using MediatR;

namespace CampusLifeOS.Application.Features.Attendance.Queries.GetAttendanceShortageList;

public record GetAttendanceShortageListQuery : IRequest<Result<IReadOnlyList<AttendanceShortageDto>>>
{
    public Guid? DepartmentId { get; init; }
    public string? Section { get; init; }
    public double ThresholdPercentage { get; init; } = 75.0;
}
