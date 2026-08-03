using System;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Exams.DTOs;
using MediatR;

namespace CampusLifeOS.Application.Features.Exams.Queries.GetExamStats;

public record GetExamStatsQuery(Guid? ExamId = null, Guid? DepartmentId = null) : IRequest<Result<ExamStatsDto>>;
