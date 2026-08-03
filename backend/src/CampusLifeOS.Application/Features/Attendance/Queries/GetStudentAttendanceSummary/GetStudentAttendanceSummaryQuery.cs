using System;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Attendance.DTOs;
using MediatR;

namespace CampusLifeOS.Application.Features.Attendance.Queries.GetStudentAttendanceSummary;

public record GetStudentAttendanceSummaryQuery(Guid StudentId, Guid? CourseId) : IRequest<Result<AttendanceSummaryDto>>;
