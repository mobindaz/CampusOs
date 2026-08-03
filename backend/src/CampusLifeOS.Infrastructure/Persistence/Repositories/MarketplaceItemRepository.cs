using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading;
using System.Threading.Tasks;
using CampusLifeOS.Domain.Entities.Marketplace;
using CampusLifeOS.Domain.Interfaces;
using CampusLifeOS.Domain.Models;
using CampusLifeOS.Domain.Enumerations;
using Microsoft.EntityFrameworkCore;

namespace CampusLifeOS.Infrastructure.Persistence.Repositories;

public class MarketplaceItemRepository : IMarketplaceItemRepository
{
    private readonly DbContext _context;

    public MarketplaceItemRepository(DbContext context)
    {
        _context = context;
    }

    public async Task<MarketplaceItem?> GetByIdAsync(Guid id, CancellationToken cancellationToken, bool includeInquiries = false)
    {
        var query = _context.Set<MarketplaceItem>().AsQueryable();
        
        if (includeInquiries)
        {
            query = query.Include(x => x.Inquiries);
        }
        
        return await query.FirstOrDefaultAsync(x => x.Id == id, cancellationToken);
    }

    public async Task<(IReadOnlyList<MarketplaceItem> Items, int TotalCount)> GetAllAsync(MarketplaceItemSearchParams searchParams, CancellationToken cancellationToken)
    {
        var query = BuildSearchQuery(searchParams);
        
        var totalCount = await query.CountAsync(cancellationToken);
        
        var items = await query
            .Skip((searchParams.PageNumber - 1) * searchParams.PageSize)
            .Take(searchParams.PageSize)
            .ToListAsync(cancellationToken);
            
        return (items, totalCount);
    }

    public async Task<IReadOnlyList<MarketplaceItem>> GetAllForExportAsync(MarketplaceItemSearchParams searchParams, CancellationToken cancellationToken)
    {
        var query = BuildSearchQuery(searchParams);
        return await query.ToListAsync(cancellationToken);
    }

    public async Task<IReadOnlyList<MarketplaceItem>> GetBySellerIdAsync(Guid sellerId, CancellationToken cancellationToken)
    {
        return await _context.Set<MarketplaceItem>()
            .Where(x => x.SellerId == sellerId)
            .OrderByDescending(x => x.CreatedAt)
            .ToListAsync(cancellationToken);
    }

    public async Task AddAsync(MarketplaceItem item, CancellationToken cancellationToken)
    {
        await _context.Set<MarketplaceItem>().AddAsync(item, cancellationToken);
    }

    public Task UpdateAsync(MarketplaceItem item, CancellationToken cancellationToken)
    {
        _context.Set<MarketplaceItem>().Update(item);
        return Task.CompletedTask;
    }

    public async Task<bool> SoftDeleteAsync(Guid id, CancellationToken cancellationToken)
    {
        var item = await _context.Set<MarketplaceItem>().FindAsync(new object[] { id }, cancellationToken);
        if (item == null) return false;
        
        item.SoftDelete();
        _context.Set<MarketplaceItem>().Update(item);
        return true;
    }

    public async Task<MarketplaceStatsModel> GetStatsAsync(CancellationToken cancellationToken)
    {
        var items = await _context.Set<MarketplaceItem>().ToListAsync(cancellationToken);
        
        var total = items.Count;
        var active = items.Count(x => x.Status == ListingStatus.Active);
        var sold = items.Count(x => x.Status == ListingStatus.Sold);
        var value = items.Where(x => x.Status == ListingStatus.Active).Sum(x => x.Price);
        
        var breakdown = items
            .GroupBy(x => x.Category.ToString())
            .ToDictionary(g => g.Key, g => g.Count());
            
        return new MarketplaceStatsModel(total, active, sold, value, breakdown);
    }
    
    private IQueryable<MarketplaceItem> BuildSearchQuery(MarketplaceItemSearchParams searchParams)
    {
        var query = _context.Set<MarketplaceItem>().AsQueryable();
        
        if (!string.IsNullOrWhiteSpace(searchParams.SearchTerm))
        {
            var term = $"%{searchParams.SearchTerm}%";
            query = query.Where(x => EF.Functions.ILike(x.Title, term) || 
                                     EF.Functions.ILike(x.Description, term) || 
                                     EF.Functions.ILike(x.Location, term));
        }
        
        if (searchParams.Category.HasValue)
            query = query.Where(x => x.Category == searchParams.Category.Value);
            
        if (searchParams.Condition.HasValue)
            query = query.Where(x => x.Condition == searchParams.Condition.Value);
            
        if (searchParams.Status.HasValue)
            query = query.Where(x => x.Status == searchParams.Status.Value);
            
        if (searchParams.MinPrice.HasValue)
            query = query.Where(x => x.Price >= searchParams.MinPrice.Value);
            
        if (searchParams.MaxPrice.HasValue)
            query = query.Where(x => x.Price <= searchParams.MaxPrice.Value);
            
        if (searchParams.SellerId.HasValue)
            query = query.Where(x => x.SellerId == searchParams.SellerId.Value);
            
        if (searchParams.SortBy.Equals("Price", StringComparison.OrdinalIgnoreCase))
            query = searchParams.SortDescending ? query.OrderByDescending(x => x.Price) : query.OrderBy(x => x.Price);
        else
            query = searchParams.SortDescending ? query.OrderByDescending(x => x.CreatedAt) : query.OrderBy(x => x.CreatedAt);
            
        return query;
    }
}
