using System;
using System.Collections.Generic;
using System.Threading;
using System.Threading.Tasks;
using CampusLifeOS.Domain.Entities.Fees;

namespace CampusLifeOS.Domain.Interfaces;

public interface IFeeStructureRepository
{
    Task<FeeStructure?> GetByIdAsync(Guid id, CancellationToken cancellationToken = default);
    Task<IReadOnlyList<FeeStructure>> GetAllAsync(CancellationToken cancellationToken = default);
    Task AddAsync(FeeStructure structure, CancellationToken cancellationToken = default);
    Task UpdateAsync(FeeStructure structure, CancellationToken cancellationToken = default);
    Task<bool> DeleteAsync(Guid id, CancellationToken cancellationToken = default);
}
