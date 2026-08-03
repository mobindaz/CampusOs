using System;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Attendance.DTOs;
using MediatR;

namespace CampusLifeOS.Application.Features.Attendance.Queries.GetAttendanceStats;

public record GetAttendanceStatsQuery(DateOnly? Date, Guid? DepartmentId) : IRequest<Result<AttendanceStatsDto>>;
