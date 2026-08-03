using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Students.DTOs;
using MediatR;

namespace CampusLifeOS.Application.Features.Students.Queries.GetStudentStats;

public record GetStudentStatsQuery : IRequest<Result<StudentStatsDto>>;
