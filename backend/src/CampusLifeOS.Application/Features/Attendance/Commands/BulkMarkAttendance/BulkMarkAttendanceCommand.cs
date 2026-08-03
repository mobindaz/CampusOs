using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Attendance.DTOs;
using MediatR;

namespace CampusLifeOS.Application.Features.Attendance.Commands.BulkMarkAttendance;

public record BulkMarkAttendanceCommand(BulkMarkAttendanceDto Data) : IRequest<Result<int>>;
