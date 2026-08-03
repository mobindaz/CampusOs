using CampusLifeOS.Domain.Entities.Placement;
using CampusLifeOS.Domain.Interfaces;
using CampusLifeOS.Domain.Models;
using Microsoft.EntityFrameworkCore;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading;
using System.Threading.Tasks;

namespace CampusLifeOS.Infrastructure.Persistence.Repositories;

public class PlacementDriveRepository(DbContext context) : IPlacementDriveRepository
{
    public async Task<PlacementDrive?> GetByIdAsync(Guid id, CancellationToken cancellationToken, bool includeApplications = false)
    {
        var query = context.Set<PlacementDrive>().AsQueryable();
        if (includeApplications) query = query.Include(d => d.Applications);
        return await query.FirstOrDefaultAsync(d => d.Id == id, cancellationToken);
    }
    
    public async Task<(IReadOnlyList<PlacementDrive> Items, int TotalCount)> GetAllAsync(PlacementDriveSearchParams p, CancellationToken ct)
    {
        var q = context.Set<PlacementDrive>().AsQueryable();
        if (!string.IsNullOrEmpty(p.SearchTerm)) q = q.Where(d => EF.Functions.Like(d.Title, $"%{p.SearchTerm}%") || EF.Functions.Like(d.CompanyName, $"%{p.SearchTerm}%"));
        if (p.CompanyId.HasValue) q = q.Where(d => d.CompanyId == p.CompanyId);
        if (p.Status.HasValue) q = q.Where(d => d.Status == p.Status);
        
        var total = await q.CountAsync(ct);
        var items = await q.Skip((p.PageNumber - 1) * p.PageSize).Take(p.PageSize).ToListAsync(ct);
        return (items, total);
    }
    
    public async Task<IReadOnlyList<PlacementDrive>> GetAllForExportAsync(PlacementDriveSearchParams p, CancellationToken ct) => (await GetAllAsync(p, ct)).Items;
    
    public async Task AddAsync(PlacementDrive drive, CancellationToken cancellationToken) => await context.Set<PlacementDrive>().AddAsync(drive, cancellationToken);
    public Task UpdateAsync(PlacementDrive drive, CancellationToken cancellationToken) { context.Set<PlacementDrive>().Update(drive); return Task.CompletedTask; }
    public async Task<bool> SoftDeleteAsync(Guid id, CancellationToken cancellationToken)
    {
        var drive = await GetByIdAsync(id, cancellationToken);
        if (drive == null) return false;
        drive.SoftDelete();
        return true;
    }
}
