using System;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Exams.DTOs;
using MediatR;

namespace CampusLifeOS.Application.Features.Exams.Queries.GetStudentReportCard;

public record GetStudentReportCardQuery(Guid StudentId, string? AcademicYear = null) : IRequest<Result<ReportCardDto>>;
