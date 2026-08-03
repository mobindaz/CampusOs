using CampusLifeOS.Domain.Entities.TransferCertificate;
using CampusLifeOS.Domain.Interfaces;
using Microsoft.EntityFrameworkCore;

namespace CampusLifeOS.Infrastructure.Persistence.Repositories;

/// <summary>
/// Repository implementation for TcWorkflowTemplate.
/// </summary>
public class TcWorkflowTemplateRepository(ApplicationDbContext dbContext) : ITcWorkflowTemplateRepository
{
    public async Task<TcWorkflowTemplate?> GetByIdAsync(Guid id, bool includeSteps = false, CancellationToken cancellationToken = default)
    {
        var query = dbContext.Set<TcWorkflowTemplate>().AsQueryable();

        if (includeSteps)
        {
            query = query.Include(x => x.Steps.OrderBy(s => s.StepOrder));
        }

        return await query.FirstOrDefaultAsync(x => x.Id == id, cancellationToken);
    }

    public async Task<TcWorkflowTemplate?> GetDefaultAsync(CancellationToken cancellationToken = default)
    {
        return await dbContext.Set<TcWorkflowTemplate>()
            .Include(x => x.Steps.OrderBy(s => s.StepOrder))
            .FirstOrDefaultAsync(x => x.IsDefault && x.IsActive, cancellationToken);
    }

    public async Task<IEnumerable<TcWorkflowTemplate>> GetAllAsync(CancellationToken cancellationToken = default)
    {
        return await dbContext.Set<TcWorkflowTemplate>()
            .Include(x => x.Steps.OrderBy(s => s.StepOrder))
            .OrderBy(x => x.TemplateName)
            .ToListAsync(cancellationToken);
    }

    public async Task AddAsync(TcWorkflowTemplate template, CancellationToken cancellationToken = default)
    {
        await dbContext.Set<TcWorkflowTemplate>().AddAsync(template, cancellationToken);
    }

    public Task UpdateAsync(TcWorkflowTemplate template, CancellationToken cancellationToken = default)
    {
        dbContext.Set<TcWorkflowTemplate>().Update(template);
        return Task.CompletedTask;
    }

    public async Task ClearDefaultFlagAsync(CancellationToken cancellationToken = default)
    {
        await dbContext.Set<TcWorkflowTemplate>()
            .Where(x => x.IsDefault)
            .ExecuteUpdateAsync(s => s.SetProperty(x => x.IsDefault, false), cancellationToken);
    }
}
