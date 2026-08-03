using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Transport.DTOs;
using MediatR;

namespace CampusLifeOS.Application.Features.Transport.Queries.GetTransportStats;

public record GetTransportStatsQuery() : IRequest<Result<TransportStatsDto>>;
