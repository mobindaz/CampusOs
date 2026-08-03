using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading;
using System.Threading.Tasks;
using CampusLifeOS.Application.Common.Interfaces;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Complaints.DTOs;
using CampusLifeOS.Domain.Interfaces;
using MediatR;

namespace CampusLifeOS.Application.Features.Complaints.Queries.GetMyComplaints;

public class GetMyComplaintsQueryHandler : IRequestHandler<GetMyComplaintsQuery, Result<IReadOnlyList<ComplaintListItemDto>>>
{
    private readonly IComplaintRepository _complaintRepository;
    private readonly ICurrentUserService _currentUserService;

    public GetMyComplaintsQueryHandler(IComplaintRepository complaintRepository, ICurrentUserService currentUserService)
    {
        _complaintRepository = complaintRepository;
        _currentUserService = currentUserService;
    }

    public async Task<Result<IReadOnlyList<ComplaintListItemDto>>> Handle(GetMyComplaintsQuery request, CancellationToken cancellationToken)
    {
        var currentUserId = _currentUserService.UserId;
        if (currentUserId == null)
        {
            return Result<IReadOnlyList<ComplaintListItemDto>>.Failure("User is not authenticated.");
        }

        var items = await _complaintRepository.GetByComplainantIdAsync(currentUserId.Value, cancellationToken);

        var dtos = items.Select(c => new ComplaintListItemDto(
            c.Id,
            c.TicketNumber,
            c.Title,
            c.Category,
            c.Category.ToString(),
            c.Priority,
            c.Priority.ToString(),
            c.Status,
            c.Status.ToString(),
            c.ComplainantName,
            c.ComplainantRole,
            c.AssignedToName,
            c.IsAnonymous,
            c.CreatedAt
        )).ToList().AsReadOnly();

        return Result<IReadOnlyList<ComplaintListItemDto>>.Success(dtos);
    }
}
