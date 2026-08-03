using System;
using System.Collections.Generic;
using System.Threading;
using System.Threading.Tasks;
using CampusLifeOS.Domain.Entities.Transport;
using CampusLifeOS.Domain.Models;

namespace CampusLifeOS.Domain.Interfaces;

public interface IBusPassRepository
{
    Task<BusPass?> GetByIdAsync(Guid id, CancellationToken cancellationToken);
    Task<BusPass?> GetByPassNumberAsync(string passNumber, CancellationToken cancellationToken);
    Task<BusPass?> GetByStudentIdAsync(Guid studentId, CancellationToken cancellationToken);
    Task<(IReadOnlyList<BusPass> Items, int TotalCount)> GetAllAsync(BusPassSearchParams parameters, CancellationToken cancellationToken);
    Task<string> GetNextPassNumberAsync(int year, CancellationToken cancellationToken);
    Task AddAsync(BusPass pass, CancellationToken cancellationToken);
    Task UpdateAsync(BusPass pass, CancellationToken cancellationToken);
}
