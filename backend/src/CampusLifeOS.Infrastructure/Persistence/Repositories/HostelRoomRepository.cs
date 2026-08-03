using Microsoft.EntityFrameworkCore;
using CampusLifeOS.Domain.Entities.Hostel;
using CampusLifeOS.Domain.Interfaces;
using CampusLifeOS.Domain.Models;

namespace CampusLifeOS.Infrastructure.Persistence.Repositories;

public class HostelRoomRepository(DbContext context) : IHostelRoomRepository
{
    public async Task<HostelRoom?> GetByIdAsync(Guid id, CancellationToken cancellationToken = default) => await context.Set<HostelRoom>().FirstOrDefaultAsync(x => x.Id == id, cancellationToken);
    public async Task<(IReadOnlyList<HostelRoom> Items, int TotalCount)> GetAllAsync(HostelRoomSearchParams searchParams, CancellationToken cancellationToken = default)
    {
        var query = context.Set<HostelRoom>().AsQueryable();
        if(!string.IsNullOrEmpty(searchParams.SearchTerm)) query = query.Where(x => EF.Functions.Like(x.RoomNumber, $"%{searchParams.SearchTerm}%"));
        var count = await query.CountAsync(cancellationToken);
        var items = await query.Skip((searchParams.PageNumber - 1) * searchParams.PageSize).Take(searchParams.PageSize).ToListAsync(cancellationToken);
        return (items, count);
    }
    public async Task AddAsync(HostelRoom room, CancellationToken cancellationToken = default) => await context.Set<HostelRoom>().AddAsync(room, cancellationToken);
    public Task UpdateAsync(HostelRoom room, CancellationToken cancellationToken = default) { context.Set<HostelRoom>().Update(room); return Task.CompletedTask; }
}
