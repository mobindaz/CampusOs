using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.TC.DTOs;
using MediatR;

namespace CampusLifeOS.Application.Features.TC.Queries.GetTCStats;

public record GetTCStatsQuery : IRequest<Result<TCStatsDto>>;
