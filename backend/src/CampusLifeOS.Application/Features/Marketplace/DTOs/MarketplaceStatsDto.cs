using System.Collections.Generic;

namespace CampusLifeOS.Application.Features.Marketplace.DTOs;

public record MarketplaceStatsDto(
    int TotalListings,
    int ActiveListingsCount,
    int SoldItemsCount,
    decimal TotalMarketplaceValue,
    Dictionary<string, int> CategoryBreakdown
);
