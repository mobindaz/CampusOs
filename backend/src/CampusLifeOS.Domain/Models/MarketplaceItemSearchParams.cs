using System;
using CampusLifeOS.Domain.Enumerations;

namespace CampusLifeOS.Domain.Models;

public record MarketplaceItemSearchParams(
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
);
