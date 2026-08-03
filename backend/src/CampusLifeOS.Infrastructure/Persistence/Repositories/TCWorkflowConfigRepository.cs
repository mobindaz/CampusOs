using System;
using System.Collections.Generic;
using System.Threading;
using System.Threading.Tasks;
using CampusLifeOS.Domain.Entities.TC;
using CampusLifeOS.Domain.Interfaces;

namespace CampusLifeOS.Infrastructure.Persistence.Repositories;

public class TCWorkflowConfigRepository : ITCWorkflowConfigRepository
{
    // Dummy Implementation
    public Task AddAsync(TCWorkflowConfig config, CancellationToken cancellationToken) => Task.CompletedTask;
    public Task<TCWorkflowConfig?> GetActiveConfigAsync(Guid? departmentId, CancellationToken cancellationToken) => Task.FromResult<TCWorkflowConfig?>(null);
    public Task<IReadOnlyList<TCWorkflowConfig>> GetAllAsync(CancellationToken cancellationToken) => Task.FromResult((IReadOnlyList<TCWorkflowConfig>)new List<TCWorkflowConfig>());
    public Task<TCWorkflowConfig?> GetByIdAsync(Guid id, CancellationToken cancellationToken) => Task.FromResult<TCWorkflowConfig?>(null);
    public Task UpdateAsync(TCWorkflowConfig config, CancellationToken cancellationToken) => Task.CompletedTask;
}
