using System.Threading;
using System.Threading.Tasks;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Marketplace.DTOs;
using CampusLifeOS.Domain.Interfaces;
using MediatR;

namespace CampusLifeOS.Application.Features.Marketplace.Queries.GetMarketplaceStats;

public class GetMarketplaceStatsQueryHandler : IRequestHandler<GetMarketplaceStatsQuery, Result<MarketplaceStatsDto>>
{
    private readonly IMarketplaceItemRepository _repository;

    public GetMarketplaceStatsQueryHandler(IMarketplaceItemRepository repository)
    {
        _repository = repository;
    }

    public async Task<Result<MarketplaceStatsDto>> Handle(GetMarketplaceStatsQuery request, CancellationToken cancellationToken)
    {
        var stats = await _repository.GetStatsAsync(cancellationToken);
        
        var dto = new MarketplaceStatsDto(
            stats.TotalListings,
            stats.ActiveListingsCount,
            stats.SoldItemsCount,
            stats.TotalMarketplaceValue,
            stats.CategoryBreakdown
        );

        return Result<MarketplaceStatsDto>.Success(dto);
    }
}
