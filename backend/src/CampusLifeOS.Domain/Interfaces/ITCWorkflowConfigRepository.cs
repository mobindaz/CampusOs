using System;
using System.Collections.Generic;
using System.Threading;
using System.Threading.Tasks;
using CampusLifeOS.Domain.Entities.TC;

namespace CampusLifeOS.Domain.Interfaces;

public interface ITCWorkflowConfigRepository
{
    Task<TCWorkflowConfig?> GetActiveConfigAsync(Guid? departmentId, CancellationToken cancellationToken);
    Task<TCWorkflowConfig?> GetByIdAsync(Guid id, CancellationToken cancellationToken);
    Task<IReadOnlyList<TCWorkflowConfig>> GetAllAsync(CancellationToken cancellationToken);
    Task AddAsync(TCWorkflowConfig config, CancellationToken cancellationToken);
    Task UpdateAsync(TCWorkflowConfig config, CancellationToken cancellationToken);
}
