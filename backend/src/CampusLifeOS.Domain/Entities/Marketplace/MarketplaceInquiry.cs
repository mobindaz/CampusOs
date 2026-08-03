using System;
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
