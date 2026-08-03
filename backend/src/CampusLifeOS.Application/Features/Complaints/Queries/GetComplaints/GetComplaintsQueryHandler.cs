using System;
using System.Linq;
using System.Threading;
using System.Threading.Tasks;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Complaints.DTOs;
using CampusLifeOS.Domain.Interfaces;
using CampusLifeOS.Domain.Models;
using MediatR;

namespace CampusLifeOS.Application.Features.Complaints.Queries.GetComplaints;

public class GetComplaintsQueryHandler : IRequestHandler<GetComplaintsQuery, Result<PaginatedList<ComplaintListItemDto>>>
{
    private readonly IComplaintRepository _complaintRepository;

    public GetComplaintsQueryHandler(IComplaintRepository complaintRepository)
    {
        _complaintRepository = complaintRepository;
    }

    public async Task<Result<PaginatedList<ComplaintListItemDto>>> Handle(GetComplaintsQuery request, CancellationToken cancellationToken)
    {
        var searchParams = new ComplaintSearchParams(
            request.SearchTerm,
            request.Category,
            request.Priority,
            request.Status,
            request.ComplainantId,
            request.AssignedToUserId,
            request.PageNumber,
            request.PageSize,
            request.SortBy,
            request.SortDescending
        );

        var (items, totalCount) = await _complaintRepository.GetAllAsync(searchParams, cancellationToken);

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
        )).ToList();

        var paginatedList = new PaginatedList<ComplaintListItemDto>(dtos, totalCount, request.PageNumber, request.PageSize);

        return Result<PaginatedList<ComplaintListItemDto>>.Success(paginatedList);
    }
}
