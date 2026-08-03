using CampusLifeOS.Domain.Entities.Hostel;
using CampusLifeOS.Domain.Models;

namespace CampusLifeOS.Domain.Interfaces;

public interface IRoomAllocationRepository
{
    Task<RoomAllocation?> GetByIdAsync(Guid id, CancellationToken cancellationToken = default);
    Task<RoomAllocation?> GetByStudentIdAsync(Guid studentId, CancellationToken cancellationToken = default);
    Task<(IReadOnlyList<RoomAllocation> Items, int TotalCount)> GetAllAsync(RoomAllocationSearchParams searchParams, CancellationToken cancellationToken = default);
    Task<IReadOnlyList<RoomAllocation>> GetAllForExportAsync(RoomAllocationSearchParams searchParams, CancellationToken cancellationToken = default);
    Task<string> GetNextAllocationNumberAsync(int year, CancellationToken cancellationToken = default);
    Task AddAsync(RoomAllocation allocation, CancellationToken cancellationToken = default);
    Task UpdateAsync(RoomAllocation allocation, CancellationToken cancellationToken = default);
    Task<HostelStatsModel> GetStatsAsync(CancellationToken cancellationToken = default);
}
