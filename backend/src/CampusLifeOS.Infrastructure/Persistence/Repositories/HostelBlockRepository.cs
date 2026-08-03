using Microsoft.EntityFrameworkCore;
using CampusLifeOS.Domain.Entities.Hostel;
using CampusLifeOS.Domain.Interfaces;

namespace CampusLifeOS.Infrastructure.Persistence.Repositories;

public class HostelBlockRepository(DbContext context) : IHostelBlockRepository
{
    public async Task<HostelBlock?> GetByIdAsync(Guid id, CancellationToken cancellationToken = default) => await context.Set<HostelBlock>().FirstOrDefaultAsync(x => x.Id == id, cancellationToken);
    public async Task<IReadOnlyList<HostelBlock>> GetAllAsync(CancellationToken cancellationToken = default) => await context.Set<HostelBlock>().ToListAsync(cancellationToken);
    public async Task AddAsync(HostelBlock block, CancellationToken cancellationToken = default) => await context.Set<HostelBlock>().AddAsync(block, cancellationToken);
    public Task UpdateAsync(HostelBlock block, CancellationToken cancellationToken = default) { context.Set<HostelBlock>().Update(block); return Task.CompletedTask; }
}
