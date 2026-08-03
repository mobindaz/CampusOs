using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading;
using System.Threading.Tasks;
using CampusLifeOS.Application.Common.Interfaces;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Marketplace.DTOs;
using CampusLifeOS.Domain.Interfaces;
using MediatR;

namespace CampusLifeOS.Application.Features.Marketplace.Queries.GetMyListings;

public class GetMyListingsQueryHandler : IRequestHandler<GetMyListingsQuery, Result<IReadOnlyList<MarketplaceItemListItemDto>>>
{
    private readonly IMarketplaceItemRepository _repository;
    private readonly ICurrentUserService _currentUserService;

    public GetMyListingsQueryHandler(IMarketplaceItemRepository repository, ICurrentUserService currentUserService)
    {
        _repository = repository;
        _currentUserService = currentUserService;
    }

    public async Task<Result<IReadOnlyList<MarketplaceItemListItemDto>>> Handle(GetMyListingsQuery request, CancellationToken cancellationToken)
    {
        var userId = _currentUserService.UserId;
        if (userId == null)
            return Result<IReadOnlyList<MarketplaceItemListItemDto>>.Failure("User is not authenticated");

        var items = await _repository.GetBySellerIdAsync(userId.Value, cancellationToken);

        var dtos = items.Select(item => new MarketplaceItemListItemDto(
            item.Id, item.Title, item.Description, item.Price, item.Condition, item.Condition.ToString(),
            item.Category, item.Category.ToString(), item.Location, item.ImageUrls,
            item.ImageUrls?.Split(',', StringSplitOptions.RemoveEmptyEntries).FirstOrDefault(),
            item.SellerId, item.SellerName, item.Status, item.Status.ToString(),
            item.IsNegotiable, item.ViewsCount, item.CreatedAt
        )).ToList();

        return Result<IReadOnlyList<MarketplaceItemListItemDto>>.Success(dtos);
    }
}
