using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Attendance.DTOs;
using MediatR;

namespace CampusLifeOS.Application.Features.Attendance.Commands.MarkAttendance;

public record MarkAttendanceCommand(MarkAttendanceDto Data) : IRequest<Result<AttendanceRecordDto>>;
