using System;
using System.Collections.Generic;
using System.Threading;
using System.Threading.Tasks;
using CampusLifeOS.Domain.Entities.Fees;
using CampusLifeOS.Domain.Interfaces;
using Microsoft.EntityFrameworkCore;

namespace CampusLifeOS.Infrastructure.Persistence.Repositories;

// Note: Requires ApplicationDbContext which should have FeeStructures DbSet
public class FeeStructureRepository(DbContext context) : IFeeStructureRepository
{
    private readonly DbContext _context = context;

    public async Task<FeeStructure?> GetByIdAsync(Guid id, CancellationToken cancellationToken = default)
    {
        return await _context.Set<FeeStructure>().FirstOrDefaultAsync(x => x.Id == id, cancellationToken);
    }

    public async Task<IReadOnlyList<FeeStructure>> GetAllAsync(CancellationToken cancellationToken = default)
    {
        return await _context.Set<FeeStructure>().ToListAsync(cancellationToken);
    }

    public async Task AddAsync(FeeStructure structure, CancellationToken cancellationToken = default)
    {
        await _context.Set<FeeStructure>().AddAsync(structure, cancellationToken);
    }

    public Task UpdateAsync(FeeStructure structure, CancellationToken cancellationToken = default)
    {
        _context.Set<FeeStructure>().Update(structure);
        return Task.CompletedTask;
    }

    public async Task<bool> DeleteAsync(Guid id, CancellationToken cancellationToken = default)
    {
        var entity = await GetByIdAsync(id, cancellationToken);
        if (entity == null) return false;

        entity.SoftDelete();
        _context.Set<FeeStructure>().Update(entity);
        return true;
    }
}
