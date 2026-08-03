using System;
using CampusLifeOS.Domain.Enumerations;

namespace CampusLifeOS.Application.Features.Marketplace.DTOs;

public record MarketplaceItemListItemDto(
    Guid Id,
    string Title,
    string Description,
    decimal Price,
    ItemCondition Condition,
    string ConditionLabel,
    ItemCategory Category,
    string CategoryLabel,
    string Location,
    string? ImageUrls,
    string? PrimaryImageUrl,
    Guid SellerId,
    string SellerName,
    ListingStatus Status,
    string StatusLabel,
    bool IsNegotiable,
    int ViewsCount,
    DateTime CreatedAt
);
