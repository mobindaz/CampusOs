using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Marketplace.DTOs;
using MediatR;

namespace CampusLifeOS.Application.Features.Marketplace.Queries.GetMarketplaceStats;

public record GetMarketplaceStatsQuery : IRequest<Result<MarketplaceStatsDto>>;
