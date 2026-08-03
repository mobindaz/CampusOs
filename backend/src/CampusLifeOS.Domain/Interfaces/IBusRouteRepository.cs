using System;
using System.Collections.Generic;
using System.Threading;
using System.Threading.Tasks;
using CampusLifeOS.Domain.Entities.Transport;
using CampusLifeOS.Domain.Models;

namespace CampusLifeOS.Domain.Interfaces;

public interface IBusRouteRepository
{
    Task<BusRoute?> GetByIdAsync(Guid id, CancellationToken cancellationToken, bool includePasses = false);
    Task<(IReadOnlyList<BusRoute> Items, int TotalCount)> GetAllAsync(BusRouteSearchParams parameters, CancellationToken cancellationToken);
    Task<IReadOnlyList<BusRoute>> GetAllForExportAsync(BusRouteSearchParams parameters, CancellationToken cancellationToken);
    Task AddAsync(BusRoute route, CancellationToken cancellationToken);
    Task UpdateAsync(BusRoute route, CancellationToken cancellationToken);
    Task<bool> SoftDeleteAsync(Guid id, CancellationToken cancellationToken);
    Task<TransportStatsModel> GetStatsAsync(CancellationToken cancellationToken);
}
