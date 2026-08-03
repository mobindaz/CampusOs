using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading;
using System.Threading.Tasks;
using CampusLifeOS.Domain.Entities.Complaints;
using CampusLifeOS.Domain.Interfaces;
using Microsoft.EntityFrameworkCore;

namespace CampusLifeOS.Infrastructure.Persistence.Repositories;

public class ComplaintCommentRepository : IComplaintCommentRepository
{
    private readonly DbContext _context;

    public ComplaintCommentRepository(DbContext context)
    {
        _context = context;
    }

    public async Task AddAsync(ComplaintComment comment, CancellationToken cancellationToken)
    {
        await _context.Set<ComplaintComment>().AddAsync(comment, cancellationToken);
    }

    public async Task<IReadOnlyList<ComplaintComment>> GetByComplaintIdAsync(Guid complaintId, CancellationToken cancellationToken)
    {
        return await _context.Set<ComplaintComment>()
            .Where(c => c.ComplaintId == complaintId)
            .OrderBy(c => c.CreatedAt)
            .ToListAsync(cancellationToken);
    }
}
