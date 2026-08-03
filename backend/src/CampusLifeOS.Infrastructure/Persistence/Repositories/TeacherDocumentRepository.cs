using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading;
using System.Threading.Tasks;
using CampusLifeOS.Domain.Entities.Teachers;
using CampusLifeOS.Domain.Interfaces;
using CampusLifeOS.Infrastructure.Persistence.Contexts;
using Microsoft.EntityFrameworkCore;

namespace CampusLifeOS.Infrastructure.Persistence.Repositories;

public class TeacherDocumentRepository(ApplicationDbContext context) : ITeacherDocumentRepository
{
    public async Task AddAsync(TeacherDocument doc, CancellationToken cancellationToken)
    {
        await context.Set<TeacherDocument>().AddAsync(doc, cancellationToken);
    }

    public async Task<IReadOnlyList<TeacherDocument>> GetByTeacherIdAsync(Guid teacherId, CancellationToken cancellationToken)
    {
        return await context.Set<TeacherDocument>()
            .Where(d => d.TeacherId == teacherId)
            .ToListAsync(cancellationToken);
    }

    public async Task<TeacherDocument?> GetByIdAsync(Guid id, CancellationToken cancellationToken)
    {
        return await context.Set<TeacherDocument>()
            .FirstOrDefaultAsync(d => d.Id == id, cancellationToken);
    }

    public async Task<bool> DeleteAsync(Guid id, CancellationToken cancellationToken)
    {
        var doc = await GetByIdAsync(id, cancellationToken);
        if (doc == null)
            return false;

        context.Set<TeacherDocument>().Remove(doc);
        return true;
    }
}
