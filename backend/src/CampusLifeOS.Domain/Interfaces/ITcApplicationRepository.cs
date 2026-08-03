using System;
using System.Collections.Generic;
using System.Threading;
using System.Threading.Tasks;
using CampusLifeOS.Domain.Entities.TC;
using CampusLifeOS.Domain.Models;

namespace CampusLifeOS.Domain.Interfaces;

public interface ITCApplicationRepository
{
    Task<TCApplication?> GetByIdAsync(Guid id, CancellationToken cancellationToken, bool includeDetails = false);
    Task<TCApplication?> GetByCertificateNumberAsync(string certNo, CancellationToken cancellationToken);
    Task<IReadOnlyList<TCApplication>> GetByStudentIdAsync(Guid studentId, CancellationToken cancellationToken);
    Task<(IReadOnlyList<TCApplication> Items, int TotalCount)> GetAllAsync(TCSearchParams parameters, CancellationToken cancellationToken);
    Task<IReadOnlyList<TCApplication>> GetAllForExportAsync(TCSearchParams parameters, CancellationToken cancellationToken);
    Task<string> GetNextCertificateNumberAsync(int year, CancellationToken cancellationToken);
    Task AddAsync(TCApplication application, CancellationToken cancellationToken);
    Task UpdateAsync(TCApplication application, CancellationToken cancellationToken);
    Task<TCStatsModel> GetStatsAsync(CancellationToken cancellationToken);
}
