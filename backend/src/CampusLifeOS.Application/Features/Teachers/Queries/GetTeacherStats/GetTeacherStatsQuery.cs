using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Teachers.DTOs;
using MediatR;

namespace CampusLifeOS.Application.Features.Teachers.Queries.GetTeacherStats;

public record GetTeacherStatsQuery() : IRequest<Result<TeacherStatsDto>>;
