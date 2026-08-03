using System;

namespace CampusLifeOS.Application.Features.Marketplace.DTOs;

public record MarketplaceInquiryDto(
    Guid Id,
    Guid MarketplaceItemId,
    string ItemTitle,
    Guid BuyerId,
    string BuyerName,
    string BuyerEmail,
    string BuyerPhone,
    string Message,
    decimal? OfferPrice,
    DateTime CreatedAt
);
