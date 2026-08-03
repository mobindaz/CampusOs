using System;
using System.Collections.Generic;
using CampusLifeOS.Domain.Enumerations;

namespace CampusLifeOS.Application.Features.Marketplace.DTOs;

public record MarketplaceItemDetailDto(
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
    DateTime CreatedAt,
    string SellerEmail,
    string SellerPhone,
    List<string> ImageUrlsList,
    IReadOnlyList<MarketplaceInquiryDto> Inquiries
);
