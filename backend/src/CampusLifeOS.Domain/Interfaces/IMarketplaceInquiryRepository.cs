using System;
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
