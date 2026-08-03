using System;
using CampusLifeOS.Domain.Enumerations;

namespace CampusLifeOS.Application.Features.Marketplace.DTOs;

public record UpdateItemStatusDto(
    Guid MarketplaceItemId,
    ListingStatus Status
);
