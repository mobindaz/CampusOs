using System;
using System.Linq;
using System.Threading;
using System.Threading.Tasks;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Marketplace.DTOs;
using CampusLifeOS.Domain.Interfaces;
using CampusLifeOS.Domain.Models;
using MediatR;

namespace CampusLifeOS.Application.Features.Marketplace.Queries.GetMarketplaceItems;

public class GetMarketplaceItemsQueryHandler : IRequestHandler<GetMarketplaceItemsQuery, Result<PaginatedList<MarketplaceItemListItemDto>>>
{
    private readonly IMarketplaceItemRepository _repository;

    public GetMarketplaceItemsQueryHandler(IMarketplaceItemRepository repository)
    {
        _repository = repository;
    }

    public async Task<Result<PaginatedList<MarketplaceItemListItemDto>>> Handle(GetMarketplaceItemsQuery request, CancellationToken cancellationToken)
    {
        var searchParams = new MarketplaceItemSearchParams(
            request.SearchTerm, request.Category, request.Condition, request.Status,
            request.MinPrice, request.MaxPrice, request.SellerId, request.PageNumber,
            request.PageSize, request.SortBy, request.SortDescending
        );

        var (items, totalCount) = await _repository.GetAllAsync(searchParams, cancellationToken);

        var dtos = items.Select(item => new MarketplaceItemListItemDto(
            item.Id, item.Title, item.Description, item.Price, item.Condition, item.Condition.ToString(),
            item.Category, item.Category.ToString(), item.Location, item.ImageUrls,
            item.ImageUrls?.Split(',', StringSplitOptions.RemoveEmptyEntries).FirstOrDefault(),
            item.SellerId, item.SellerName, item.Status, item.Status.ToString(),
            item.IsNegotiable, item.ViewsCount, item.CreatedAt
        )).ToList();

        var paginatedList = new PaginatedList<MarketplaceItemListItemDto>(dtos, totalCount, request.PageNumber, request.PageSize);

        return Result<PaginatedList<MarketplaceItemListItemDto>>.Success(paginatedList);
    }
}
