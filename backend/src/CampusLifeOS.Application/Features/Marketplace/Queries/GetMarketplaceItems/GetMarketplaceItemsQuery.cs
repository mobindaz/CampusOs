using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Marketplace.DTOs;
using CampusLifeOS.Domain.Enumerations;
using MediatR;
using System;

namespace CampusLifeOS.Application.Features.Marketplace.Queries.GetMarketplaceItems;

public record GetMarketplaceItemsQuery(
    string? SearchTerm = null,
    ItemCategory? Category = null,
    ItemCondition? Condition = null,
    ListingStatus? Status = null,
    decimal? MinPrice = null,
    decimal? MaxPrice = null,
    Guid? SellerId = null,
    int PageNumber = 1,
    int PageSize = 20,
    string SortBy = "CreatedAt",
    bool SortDescending = true
) : IRequest<Result<PaginatedList<MarketplaceItemListItemDto>>>;
