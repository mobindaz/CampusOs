using CampusLifeOS.Domain.Entities.Placement;
using CampusLifeOS.Domain.Models;
using System;
using System.Collections.Generic;
using System.Threading;
using System.Threading.Tasks;

namespace CampusLifeOS.Domain.Interfaces;

public interface IPlacementDriveRepository
{
    Task<PlacementDrive?> GetByIdAsync(Guid id, CancellationToken cancellationToken, bool includeApplications = false);
    Task<(IReadOnlyList<PlacementDrive> Items, int TotalCount)> GetAllAsync(PlacementDriveSearchParams searchParams, CancellationToken cancellationToken);
    Task<IReadOnlyList<PlacementDrive>> GetAllForExportAsync(PlacementDriveSearchParams searchParams, CancellationToken cancellationToken);
    Task AddAsync(PlacementDrive drive, CancellationToken cancellationToken);
    Task UpdateAsync(PlacementDrive drive, CancellationToken cancellationToken);
    Task<bool> SoftDeleteAsync(Guid id, CancellationToken cancellationToken);
}
