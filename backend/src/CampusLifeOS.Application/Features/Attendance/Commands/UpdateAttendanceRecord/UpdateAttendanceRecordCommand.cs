using System;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Attendance.DTOs;
using CampusLifeOS.Domain.Enumerations;
using MediatR;

namespace CampusLifeOS.Application.Features.Attendance.Commands.UpdateAttendanceRecord;

public record UpdateAttendanceRecordCommand(Guid Id, AttendanceStatus Status, string? Remarks) : IRequest<Result<AttendanceRecordDto>>;
