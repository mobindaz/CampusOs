using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Placement.DTOs;
using MediatR;

namespace CampusLifeOS.Application.Features.Placement.Queries.GetPlacementStats;

public record GetPlacementStatsQuery() : IRequest<Result<PlacementStatsDto>>;
