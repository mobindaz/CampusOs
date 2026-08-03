using System;
using CampusLifeOS.Application.Common.Models;
using MediatR;

namespace CampusLifeOS.Application.Features.Attendance.Commands.DeleteAttendanceRecord;

public record DeleteAttendanceRecordCommand(Guid Id) : IRequest<Result>;
