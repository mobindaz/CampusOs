using System;
using CampusLifeOS.Domain.Common;
using CampusLifeOS.Domain.Enumerations;

namespace CampusLifeOS.Domain.Events.Marketplace;

public record MarketplaceItemListedDomainEvent(Guid ItemId, string Title, decimal Price, ItemCategory Category) : IDomainEvent;
