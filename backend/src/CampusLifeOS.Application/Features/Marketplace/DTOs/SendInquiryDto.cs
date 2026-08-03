using System;

namespace CampusLifeOS.Application.Features.Marketplace.DTOs;

public record SendInquiryDto(
    Guid MarketplaceItemId,
    string Message,
    decimal? OfferPrice
);
