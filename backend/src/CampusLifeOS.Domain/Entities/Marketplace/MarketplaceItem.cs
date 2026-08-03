using System;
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
