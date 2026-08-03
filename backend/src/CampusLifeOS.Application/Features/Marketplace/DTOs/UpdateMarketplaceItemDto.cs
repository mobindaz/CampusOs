using CampusLifeOS.Domain.Enumerations;

namespace CampusLifeOS.Application.Features.Marketplace.DTOs;

public record UpdateMarketplaceItemDto(
    string Title,
    string Description,
    decimal Price,
    ItemCondition Condition,
    ItemCategory Category,
    string Location,
    string? ImageUrls,
    bool IsNegotiable
);
