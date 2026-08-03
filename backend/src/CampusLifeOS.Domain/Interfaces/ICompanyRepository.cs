using CampusLifeOS.Domain.Entities.Placement;
using System;
using System.Collections.Generic;
using System.Threading;
using System.Threading.Tasks;

namespace CampusLifeOS.Domain.Interfaces;

public interface ICompanyRepository
{
    Task<Company?> GetByIdAsync(Guid id, CancellationToken cancellationToken);
    Task<IReadOnlyList<Company>> GetAllAsync(CancellationToken cancellationToken);
    Task AddAsync(Company company, CancellationToken cancellationToken);
    Task UpdateAsync(Company company, CancellationToken cancellationToken);
}
