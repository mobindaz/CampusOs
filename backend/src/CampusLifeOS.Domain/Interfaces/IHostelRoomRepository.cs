using CampusLifeOS.Domain.Entities.Hostel;
using CampusLifeOS.Domain.Models;

namespace CampusLifeOS.Domain.Interfaces;

public interface IHostelRoomRepository
{
    Task<HostelRoom?> GetByIdAsync(Guid id, CancellationToken cancellationToken = default);
    Task<(IReadOnlyList<HostelRoom> Items, int TotalCount)> GetAllAsync(HostelRoomSearchParams searchParams, CancellationToken cancellationToken = default);
    Task AddAsync(HostelRoom room, CancellationToken cancellationToken = default);
    Task UpdateAsync(HostelRoom room, CancellationToken cancellationToken = default);
}
