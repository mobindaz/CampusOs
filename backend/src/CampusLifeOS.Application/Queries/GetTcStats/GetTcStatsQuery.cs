using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.DTOs;
using MediatR;

namespace CampusLifeOS.Application.Queries.GetTcStats;

public record GetTcStatsQuery() : IRequest<Result<TcStatsDto>>;
