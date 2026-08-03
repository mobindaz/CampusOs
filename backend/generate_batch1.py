import os

base_dir = r"C:\Users\user\.gemini\antigravity\scratch\CampusLifeOS\backend\src"

files = {
    r"CampusLifeOS.Domain\Enumerations\ItemCategory.cs": """namespace CampusLifeOS.Domain.Enumerations;

public enum ItemCategory
{
    Books_Notes = 1,
    Electronics_Gadgets = 2,
    Furniture = 3,
    Clothing_Accessories = 4,
    Bicycles_Vehicles = 5,
    Sports_Fitness = 6,
    HostelEssentials = 7,
    Other = 8
}
""",
    r"CampusLifeOS.Domain\Enumerations\ItemCondition.cs": """namespace CampusLifeOS.Domain.Enumerations;

public enum ItemCondition
{
    New = 1,
    LikeNew = 2,
    Good = 3,
    Fair = 4,
    Poor = 5
}
""",
    r"CampusLifeOS.Domain\Enumerations\ListingStatus.cs": """namespace CampusLifeOS.Domain.Enumerations;

public enum ListingStatus
{
    Active = 1,
    Reserved = 2,
    Sold = 3,
    Expired = 4,
    Removed = 5
}
""",
    r"CampusLifeOS.Domain\Entities\Marketplace\MarketplaceItem.cs": """using System;
using System.Collections.Generic;
using CampusLifeOS.Domain.Common;
using CampusLifeOS.Domain.Enumerations;

namespace CampusLifeOS.Domain.Entities.Marketplace;

public class MarketplaceItem : AuditableEntity
{
    public string Title { get; private set; } = default!;
    public string Description { get; private set; } = default!;
    public decimal Price { get; private set; }
    public ItemCondition Condition { get; private set; }
    public ItemCategory Category { get; private set; }
    public string Location { get; private set; } = default!;
    public string? ImageUrls { get; private set; }
    public Guid SellerId { get; private set; }
    public string SellerName { get; private set; } = default!;
    public string SellerEmail { get; private set; } = default!;
    public string SellerPhone { get; private set; } = default!;
    public ListingStatus Status { get; private set; }
    public bool IsNegotiable { get; private set; }
    public int ViewsCount { get; private set; }
    
    private readonly List<MarketplaceInquiry> _inquiries = new();
    public ICollection<MarketplaceInquiry> Inquiries => _inquiries;

    protected MarketplaceItem() { }

    public static MarketplaceItem Create(string title, string description, decimal price, ItemCondition condition, ItemCategory category, string location, Guid sellerId, string sellerName, string sellerEmail, string sellerPhone, bool isNegotiable = false, string? imageUrls = null)
    {
        return new MarketplaceItem
        {
            Title = title,
            Description = description,
            Price = price,
            Condition = condition,
            Category = category,
            Location = location,
            SellerId = sellerId,
            SellerName = sellerName,
            SellerEmail = sellerEmail,
            SellerPhone = sellerPhone,
            IsNegotiable = isNegotiable,
            ImageUrls = imageUrls,
            Status = ListingStatus.Active,
            ViewsCount = 0
        };
    }

    public void Update(string title, string description, decimal price, ItemCondition condition, ItemCategory category, string location, bool isNegotiable, string? imageUrls)
    {
        Title = title;
        Description = description;
        Price = price;
        Condition = condition;
        Category = category;
        Location = location;
        IsNegotiable = isNegotiable;
        ImageUrls = imageUrls;
    }

    public void UpdateStatus(ListingStatus status)
    {
        Status = status;
    }

    public void IncrementViews()
    {
        ViewsCount++;
    }
}
""",
    r"CampusLifeOS.Domain\Entities\Marketplace\MarketplaceInquiry.cs": """using System;
using CampusLifeOS.Domain.Common;

namespace CampusLifeOS.Domain.Entities.Marketplace;

public class MarketplaceInquiry : BaseEntity
{
    public Guid MarketplaceItemId { get; private set; }
    public MarketplaceItem MarketplaceItem { get; private set; } = default!;
    public string ItemTitle { get; private set; } = default!;
    public Guid BuyerId { get; private set; }
    public string BuyerName { get; private set; } = default!;
    public string BuyerEmail { get; private set; } = default!;
    public string BuyerPhone { get; private set; } = default!;
    public string Message { get; private set; } = default!;
    public decimal? OfferPrice { get; private set; }

    protected MarketplaceInquiry() { }

    public static MarketplaceInquiry Create(Guid marketplaceItemId, string itemTitle, Guid buyerId, string buyerName, string buyerEmail, string buyerPhone, string message, decimal? offerPrice = null)
    {
        return new MarketplaceInquiry
        {
            MarketplaceItemId = marketplaceItemId,
            ItemTitle = itemTitle,
            BuyerId = buyerId,
            BuyerName = buyerName,
            BuyerEmail = buyerEmail,
            BuyerPhone = buyerPhone,
            Message = message,
            OfferPrice = offerPrice
        };
    }
}
""",
    r"CampusLifeOS.Domain\Events\Marketplace\MarketplaceItemListedDomainEvent.cs": """using System;
using CampusLifeOS.Domain.Common;
using CampusLifeOS.Domain.Enumerations;

namespace CampusLifeOS.Domain.Events.Marketplace;

public record MarketplaceItemListedDomainEvent(Guid ItemId, string Title, decimal Price, ItemCategory Category) : IDomainEvent;
""",
    r"CampusLifeOS.Domain\Events\Marketplace\MarketplaceItemSoldDomainEvent.cs": """using System;
using CampusLifeOS.Domain.Common;

namespace CampusLifeOS.Domain.Events.Marketplace;

public record MarketplaceItemSoldDomainEvent(Guid ItemId, string Title, decimal Price, Guid SellerId) : IDomainEvent;
""",
    r"CampusLifeOS.Domain\Interfaces\IMarketplaceItemRepository.cs": """using System;
using System.Collections.Generic;
using System.Threading;
using System.Threading.Tasks;
using CampusLifeOS.Domain.Entities.Marketplace;
using CampusLifeOS.Domain.Models;

namespace CampusLifeOS.Domain.Interfaces;

public interface IMarketplaceItemRepository
{
    Task<MarketplaceItem?> GetByIdAsync(Guid id, CancellationToken cancellationToken, bool includeInquiries = false);
    Task<(IReadOnlyList<MarketplaceItem> Items, int TotalCount)> GetAllAsync(MarketplaceItemSearchParams searchParams, CancellationToken cancellationToken);
    Task<IReadOnlyList<MarketplaceItem>> GetAllForExportAsync(MarketplaceItemSearchParams searchParams, CancellationToken cancellationToken);
    Task<IReadOnlyList<MarketplaceItem>> GetBySellerIdAsync(Guid sellerId, CancellationToken cancellationToken);
    Task AddAsync(MarketplaceItem item, CancellationToken cancellationToken);
    Task UpdateAsync(MarketplaceItem item, CancellationToken cancellationToken);
    Task<bool> SoftDeleteAsync(Guid id, CancellationToken cancellationToken);
    Task<MarketplaceStatsModel> GetStatsAsync(CancellationToken cancellationToken);
}
""",
    r"CampusLifeOS.Domain\Interfaces\IMarketplaceInquiryRepository.cs": """using System;
using System.Collections.Generic;
using System.Threading;
using System.Threading.Tasks;
using CampusLifeOS.Domain.Entities.Marketplace;

namespace CampusLifeOS.Domain.Interfaces;

public interface IMarketplaceInquiryRepository
{
    Task AddAsync(MarketplaceInquiry inquiry, CancellationToken cancellationToken);
    Task<IReadOnlyList<MarketplaceInquiry>> GetByItemIdAsync(Guid itemId, CancellationToken cancellationToken);
}
""",
    r"CampusLifeOS.Domain\Models\MarketplaceItemSearchParams.cs": """using System;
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
""",
    r"CampusLifeOS.Domain\Models\MarketplaceStatsModel.cs": """using System.Collections.Generic;

namespace CampusLifeOS.Domain.Models;

public record MarketplaceStatsModel(
    int TotalListings,
    int ActiveListingsCount,
    int SoldItemsCount,
    decimal TotalMarketplaceValue,
    Dictionary<string, int> CategoryBreakdown
);
""",
}

for rel_path, content in files.items():
    full_path = os.path.join(base_dir, rel_path)
    os.makedirs(os.path.dirname(full_path), exist_ok=True)
    with open(full_path, 'w', encoding='utf-8') as f:
        f.write(content)

print("Batch 1 created successfully.")
