using System;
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
