using System;
using System.Linq;
using System.Threading;
using System.Threading.Tasks;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Complaints.DTOs;
using CampusLifeOS.Domain.Interfaces;
using MediatR;

namespace CampusLifeOS.Application.Features.Complaints.Queries.GetComplaintById;

public class GetComplaintByIdQueryHandler : IRequestHandler<GetComplaintByIdQuery, Result<ComplaintDetailDto>>
{
    private readonly IComplaintRepository _complaintRepository;

    public GetComplaintByIdQueryHandler(IComplaintRepository complaintRepository)
    {
        _complaintRepository = complaintRepository;
    }

    public async Task<Result<ComplaintDetailDto>> Handle(GetComplaintByIdQuery request, CancellationToken cancellationToken)
    {
        var complaint = await _complaintRepository.GetByIdAsync(request.Id, cancellationToken, includeComments: true);
        
        if (complaint == null)
        {
            return Result<ComplaintDetailDto>.Failure("Complaint not found.");
        }

        var dto = new ComplaintDetailDto(
            complaint.Id,
            complaint.TicketNumber,
            complaint.Title,
            complaint.Description,
            complaint.Category,
            complaint.Category.ToString(),
            complaint.Priority,
            complaint.Priority.ToString(),
            complaint.Status,
            complaint.Status.ToString(),
            complaint.ComplainantName,
            complaint.ComplainantEmail,
            complaint.ComplainantRole,
            complaint.AssignedToName,
            complaint.IsAnonymous,
            complaint.CreatedAt,
            complaint.AttachmentUrl,
            complaint.ResolutionSummary,
            complaint.ResolvedAt,
            complaint.Comments.Select(c => new ComplaintCommentDto(
                c.Id,
                c.ComplaintId,
                c.UserId,
                c.UserName,
                c.UserRole,
                c.CommentText,
                c.AttachmentUrl,
                c.IsInternalNote,
                c.CreatedAt
            )).ToList().AsReadOnly()
        );

        return Result<ComplaintDetailDto>.Success(dto);
    }
}
