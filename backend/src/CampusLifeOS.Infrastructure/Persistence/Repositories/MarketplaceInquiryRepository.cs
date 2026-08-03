using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading;
using System.Threading.Tasks;
using CampusLifeOS.Domain.Entities.Marketplace;
using CampusLifeOS.Domain.Interfaces;
using Microsoft.EntityFrameworkCore;

namespace CampusLifeOS.Infrastructure.Persistence.Repositories;

public class MarketplaceInquiryRepository : IMarketplaceInquiryRepository
{
    private readonly DbContext _context;

    public MarketplaceInquiryRepository(DbContext context)
    {
        _context = context;
    }

    public async Task AddAsync(MarketplaceInquiry inquiry, CancellationToken cancellationToken)
    {
        await _context.Set<MarketplaceInquiry>().AddAsync(inquiry, cancellationToken);
    }

    public async Task<IReadOnlyList<MarketplaceInquiry>> GetByItemIdAsync(Guid itemId, CancellationToken cancellationToken)
    {
        return await _context.Set<MarketplaceInquiry>()
            .Where(x => x.MarketplaceItemId == itemId)
            .OrderByDescending(x => x.CreatedAt)
            .ToListAsync(cancellationToken);
    }
}
