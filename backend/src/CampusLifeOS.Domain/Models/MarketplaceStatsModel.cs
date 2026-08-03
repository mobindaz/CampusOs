using System.Collections.Generic;

namespace CampusLifeOS.Domain.Models;

public record MarketplaceStatsModel(
    int TotalListings,
    int ActiveListingsCount,
    int SoldItemsCount,
    decimal TotalMarketplaceValue,
    Dictionary<string, int> CategoryBreakdown
);
