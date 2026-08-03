using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading;
using System.Threading.Tasks;
using CampusLifeOS.Domain.Entities.Students;
using CampusLifeOS.Domain.Interfaces;
using Microsoft.EntityFrameworkCore;

namespace CampusLifeOS.Infrastructure.Persistence.Repositories;

public class StudentDocumentRepository : IStudentDocumentRepository
{
    private readonly ApplicationDbContext _dbContext;
    private readonly DbSet<StudentDocument> _documents;

    public StudentDocumentRepository(ApplicationDbContext dbContext)
    {
        _dbContext = dbContext;
        _documents = _dbContext.Set<StudentDocument>();
    }

    public async Task AddAsync(StudentDocument doc, CancellationToken cancellationToken)
    {
        await _documents.AddAsync(doc, cancellationToken);
    }

    public async Task<IReadOnlyList<StudentDocument>> GetByStudentIdAsync(Guid studentId, CancellationToken cancellationToken)
    {
        return await _documents
            .Where(d => d.StudentId == studentId)
            .ToListAsync(cancellationToken);
    }

    public async Task<StudentDocument?> GetByIdAsync(Guid id, CancellationToken cancellationToken)
    {
        return await _documents.FirstOrDefaultAsync(d => d.Id == id, cancellationToken);
    }

    public async Task<bool> DeleteAsync(Guid id, CancellationToken cancellationToken)
    {
        var doc = await GetByIdAsync(id, cancellationToken);
        if (doc == null) return false;
        
        _documents.Remove(doc);
        return true;
    }
}
