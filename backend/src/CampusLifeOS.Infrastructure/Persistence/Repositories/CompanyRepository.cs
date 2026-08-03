using CampusLifeOS.Domain.Entities.Placement;
using CampusLifeOS.Domain.Interfaces;
using Microsoft.EntityFrameworkCore;
using System;
using System.Collections.Generic;
using System.Threading;
using System.Threading.Tasks;

namespace CampusLifeOS.Infrastructure.Persistence.Repositories;

public class CompanyRepository(DbContext context) : ICompanyRepository
{
    public async Task<Company?> GetByIdAsync(Guid id, CancellationToken cancellationToken) => await context.Set<Company>().FirstOrDefaultAsync(c => c.Id == id, cancellationToken);
    public async Task<IReadOnlyList<Company>> GetAllAsync(CancellationToken cancellationToken) => await context.Set<Company>().ToListAsync(cancellationToken);
    public async Task AddAsync(Company company, CancellationToken cancellationToken) => await context.Set<Company>().AddAsync(company, cancellationToken);
    public Task UpdateAsync(Company company, CancellationToken cancellationToken)
    {
        context.Set<Company>().Update(company);
        return Task.CompletedTask;
    }
}
