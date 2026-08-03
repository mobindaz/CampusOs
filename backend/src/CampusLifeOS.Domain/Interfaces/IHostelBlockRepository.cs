using CampusLifeOS.Domain.Entities.Hostel;

namespace CampusLifeOS.Domain.Interfaces;

public interface IHostelBlockRepository
{
    Task<HostelBlock?> GetByIdAsync(Guid id, CancellationToken cancellationToken = default);
    Task<IReadOnlyList<HostelBlock>> GetAllAsync(CancellationToken cancellationToken = default);
    Task AddAsync(HostelBlock block, CancellationToken cancellationToken = default);
    Task UpdateAsync(HostelBlock block, CancellationToken cancellationToken = default);
}
