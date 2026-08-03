using System;
using System.Collections.Generic;
using System.Threading;
using System.Threading.Tasks;
using CampusLifeOS.Domain.Entities.Complaints;
using CampusLifeOS.Domain.Models;

namespace CampusLifeOS.Domain.Interfaces;

public interface IComplaintRepository
{
    Task<Complaint?> GetByIdAsync(Guid id, CancellationToken cancellationToken, bool includeComments = false);
    Task<Complaint?> GetByTicketNumberAsync(string ticketNumber, CancellationToken cancellationToken);
    Task<(IReadOnlyList<Complaint> Items, int TotalCount)> GetAllAsync(ComplaintSearchParams searchParams, CancellationToken cancellationToken);
    Task<IReadOnlyList<Complaint>> GetAllForExportAsync(ComplaintSearchParams searchParams, CancellationToken cancellationToken);
    Task<IReadOnlyList<Complaint>> GetByComplainantIdAsync(Guid complainantId, CancellationToken cancellationToken);
    Task<string> GetNextTicketNumberAsync(int year, CancellationToken cancellationToken);
    Task AddAsync(Complaint complaint, CancellationToken cancellationToken);
    Task UpdateAsync(Complaint complaint, CancellationToken cancellationToken);
    Task<bool> SoftDeleteAsync(Guid id, CancellationToken cancellationToken);
    Task<ComplaintStatsModel> GetStatsAsync(CancellationToken cancellationToken);
}
