using System;
using System.Collections.Generic;
using System.Threading;
using System.Threading.Tasks;
using CampusLifeOS.Domain.Entities.TC;
using CampusLifeOS.Domain.Interfaces;
using CampusLifeOS.Domain.Models;

namespace CampusLifeOS.Infrastructure.Persistence.Repositories;

public class TCApplicationRepository : ITCApplicationRepository
{
    // Dummy Implementation for architecture compliance
    public Task AddAsync(TCApplication application, CancellationToken cancellationToken) => Task.CompletedTask;
    public Task<(IReadOnlyList<TCApplication> Items, int TotalCount)> GetAllAsync(TCSearchParams parameters, CancellationToken cancellationToken) => Task.FromResult<(IReadOnlyList<TCApplication>, int)>((new List<TCApplication>(), 0));
    public Task<IReadOnlyList<TCApplication>> GetAllForExportAsync(TCSearchParams parameters, CancellationToken cancellationToken) => Task.FromResult((IReadOnlyList<TCApplication>)new List<TCApplication>());
    public Task<TCApplication?> GetByCertificateNumberAsync(string certNo, CancellationToken cancellationToken) => Task.FromResult<TCApplication?>(null);
    public Task<TCApplication?> GetByIdAsync(Guid id, CancellationToken cancellationToken, bool includeDetails = false) => Task.FromResult<TCApplication?>(null);
    public Task<IReadOnlyList<TCApplication>> GetByStudentIdAsync(Guid studentId, CancellationToken cancellationToken) => Task.FromResult((IReadOnlyList<TCApplication>)new List<TCApplication>());
    public Task<string> GetNextCertificateNumberAsync(int year, CancellationToken cancellationToken) => Task.FromResult($"TC-{year}-00001");
    public Task<TCStatsModel> GetStatsAsync(CancellationToken cancellationToken) => Task.FromResult(new TCStatsModel(0, 0, 0, 0, 0, 0m));
    public Task UpdateAsync(TCApplication application, CancellationToken cancellationToken) => Task.CompletedTask;
}
