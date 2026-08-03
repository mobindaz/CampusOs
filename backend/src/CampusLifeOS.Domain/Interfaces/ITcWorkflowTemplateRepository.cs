using System;
using System.Collections.Generic;
using System.Threading;
using System.Threading.Tasks;
using CampusLifeOS.Domain.Entities.TransferCertificate;

namespace CampusLifeOS.Domain.Interfaces;

public interface ITcWorkflowTemplateRepository
{
    Task<TcWorkflowTemplate?> GetByIdAsync(Guid id, CancellationToken ct, bool includeSteps = false);
    Task<TcWorkflowTemplate?> GetDefaultAsync(CancellationToken ct);
    Task<IReadOnlyList<TcWorkflowTemplate>> GetAllAsync(CancellationToken ct);
    Task AddAsync(TcWorkflowTemplate entity, CancellationToken ct);
    Task UpdateAsync(TcWorkflowTemplate entity, CancellationToken ct);
    Task ClearDefaultFlagAsync(CancellationToken ct);
}
