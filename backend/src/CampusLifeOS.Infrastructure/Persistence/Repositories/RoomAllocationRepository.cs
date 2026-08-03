using Microsoft.EntityFrameworkCore;
using CampusLifeOS.Domain.Entities.Hostel;
using CampusLifeOS.Domain.Interfaces;
using CampusLifeOS.Domain.Models;

namespace CampusLifeOS.Infrastructure.Persistence.Repositories;

public class RoomAllocationRepository(DbContext context) : IRoomAllocationRepository
{
    public async Task<RoomAllocation?> GetByIdAsync(Guid id, CancellationToken cancellationToken = default) => await context.Set<RoomAllocation>().FirstOrDefaultAsync(x => x.Id == id, cancellationToken);
    public async Task<RoomAllocation?> GetByStudentIdAsync(Guid studentId, CancellationToken cancellationToken = default) => await context.Set<RoomAllocation>().FirstOrDefaultAsync(x => x.StudentId == studentId && x.Status == CampusLifeOS.Domain.Enumerations.AllocationStatus.Active, cancellationToken);
    public async Task<(IReadOnlyList<RoomAllocation> Items, int TotalCount)> GetAllAsync(RoomAllocationSearchParams searchParams, CancellationToken cancellationToken = default)
    {
        var query = context.Set<RoomAllocation>().AsQueryable();
        var count = await query.CountAsync(cancellationToken);
        var items = await query.Skip((searchParams.PageNumber - 1) * searchParams.PageSize).Take(searchParams.PageSize).ToListAsync(cancellationToken);
        return (items, count);
    }
    public async Task<IReadOnlyList<RoomAllocation>> GetAllForExportAsync(RoomAllocationSearchParams searchParams, CancellationToken cancellationToken = default) => await context.Set<RoomAllocation>().ToListAsync(cancellationToken);
    public async Task<string> GetNextAllocationNumberAsync(int year, CancellationToken cancellationToken = default)
    {
        var count = await context.Set<RoomAllocation>().CountAsync(cancellationToken);
        return $"HST-{year}-{(count + 1):D5}";
    }
    public async Task AddAsync(RoomAllocation allocation, CancellationToken cancellationToken = default) => await context.Set<RoomAllocation>().AddAsync(allocation, cancellationToken);
    public Task UpdateAsync(RoomAllocation allocation, CancellationToken cancellationToken = default) { context.Set<RoomAllocation>().Update(allocation); return Task.CompletedTask; }
    public async Task<HostelStatsModel> GetStatsAsync(CancellationToken cancellationToken = default)
    {
        var blocks = await context.Set<HostelBlock>().CountAsync(cancellationToken);
        var rooms = await context.Set<HostelRoom>().SumAsync(x => x.Capacity, cancellationToken);
        var occupied = await context.Set<HostelRoom>().SumAsync(x => x.OccupiedCount, cancellationToken);
        return new HostelStatsModel(blocks, rooms, occupied, rooms - occupied, rooms > 0 ? (double)occupied/rooms*100 : 0, 0m, new Dictionary<string, double>());
    }
}
