using MediatR;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Events.DTOs;

namespace CampusLifeOS.Application.Features.Events.Queries.GetEventStats;

public record GetEventStatsQuery() : IRequest<Result<EventStatsDto>>;
