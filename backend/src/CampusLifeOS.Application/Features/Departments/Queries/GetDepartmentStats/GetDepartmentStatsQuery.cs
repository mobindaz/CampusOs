using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Departments.DTOs;
using MediatR;

namespace CampusLifeOS.Application.Features.Departments.Queries.GetDepartmentStats;

public record GetDepartmentStatsQuery : IRequest<Result<DepartmentStatsDto>>;
