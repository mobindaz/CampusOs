import os

base_dir = r"C:\Users\user\.gemini\antigravity\scratch\CampusLifeOS\backend\src"

files = {
    r"CampusLifeOS.Application\Features\Marketplace\DTOs\MarketplaceItemListItemDto.cs": """using System;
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
""",
    r"CampusLifeOS.Application\Features\Marketplace\DTOs\MarketplaceItemDetailDto.cs": """using System;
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
""",
    r"CampusLifeOS.Application\Features\Marketplace\DTOs\MarketplaceInquiryDto.cs": """using System;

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
""",
    r"CampusLifeOS.Application\Features\Marketplace\DTOs\CreateMarketplaceItemDto.cs": """using CampusLifeOS.Domain.Enumerations;

namespace CampusLifeOS.Application.Features.Marketplace.DTOs;

public record CreateMarketplaceItemDto(
    string Title,
    string Description,
    decimal Price,
    ItemCondition Condition,
    ItemCategory Category,
    string Location,
    string? ImageUrls,
    bool IsNegotiable
);
""",
    r"CampusLifeOS.Application\Features\Marketplace\DTOs\UpdateMarketplaceItemDto.cs": """using CampusLifeOS.Domain.Enumerations;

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
""",
    r"CampusLifeOS.Application\Features\Marketplace\DTOs\UpdateItemStatusDto.cs": """using System;
using CampusLifeOS.Domain.Enumerations;

namespace CampusLifeOS.Application.Features.Marketplace.DTOs;

public record UpdateItemStatusDto(
    Guid MarketplaceItemId,
    ListingStatus Status
);
""",
    r"CampusLifeOS.Application\Features\Marketplace\DTOs\SendInquiryDto.cs": """using System;

namespace CampusLifeOS.Application.Features.Marketplace.DTOs;

public record SendInquiryDto(
    Guid MarketplaceItemId,
    string Message,
    decimal? OfferPrice
);
""",
    r"CampusLifeOS.Application\Features\Marketplace\DTOs\MarketplaceStatsDto.cs": """using System.Collections.Generic;

namespace CampusLifeOS.Application.Features.Marketplace.DTOs;

public record MarketplaceStatsDto(
    int TotalListings,
    int ActiveListingsCount,
    int SoldItemsCount,
    decimal TotalMarketplaceValue,
    Dictionary<string, int> CategoryBreakdown
);
""",
    r"CampusLifeOS.Application\Features\Marketplace\DTOs\MarketplaceExportDto.cs": """using System;
using CampusLifeOS.Domain.Enumerations;

namespace CampusLifeOS.Application.Features.Marketplace.DTOs;

public record MarketplaceExportDto(
    string Title,
    string Category,
    string Condition,
    decimal Price,
    string Location,
    string SellerName,
    string Status,
    DateTime CreatedAt
);
"""
}

for rel_path, content in files.items():
    full_path = os.path.join(base_dir, rel_path)
    os.makedirs(os.path.dirname(full_path), exist_ok=True)
    with open(full_path, 'w', encoding='utf-8') as f:
        f.write(content)

print("Batch 2 created successfully.")
