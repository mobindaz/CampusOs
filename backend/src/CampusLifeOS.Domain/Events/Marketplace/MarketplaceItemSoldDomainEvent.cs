using System;
using CampusLifeOS.Domain.Common;

namespace CampusLifeOS.Domain.Events.Marketplace;

public record MarketplaceItemSoldDomainEvent(Guid ItemId, string Title, decimal Price, Guid SellerId) : IDomainEvent;
