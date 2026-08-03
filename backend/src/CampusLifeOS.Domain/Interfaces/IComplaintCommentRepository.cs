using System;
using System.Collections.Generic;
using System.Threading;
using System.Threading.Tasks;
using CampusLifeOS.Domain.Entities.Complaints;

namespace CampusLifeOS.Domain.Interfaces;

public interface IComplaintCommentRepository
{
    Task AddAsync(ComplaintComment comment, CancellationToken cancellationToken);
    Task<IReadOnlyList<ComplaintComment>> GetByComplaintIdAsync(Guid complaintId, CancellationToken cancellationToken);
}
