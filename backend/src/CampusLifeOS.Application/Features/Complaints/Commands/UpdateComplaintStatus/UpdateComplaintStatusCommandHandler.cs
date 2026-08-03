using System;
using System.Linq;
using System.Threading;
using System.Threading.Tasks;
using CampusLifeOS.Application.Common.Interfaces;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Complaints.DTOs;
using CampusLifeOS.Domain.Interfaces;
using MediatR;
using AutoMapper;

namespace CampusLifeOS.Application.Features.Complaints.Commands.UpdateComplaintStatus;

public class UpdateComplaintStatusCommandHandler : IRequestHandler<UpdateComplaintStatusCommand, Result<ComplaintDetailDto>>
{
    private readonly IComplaintRepository _complaintRepository;
    private readonly IUnitOfWork _unitOfWork;
    private readonly IMapper _mapper;

    public UpdateComplaintStatusCommandHandler(
        IComplaintRepository complaintRepository,
        IUnitOfWork unitOfWork,
        IMapper mapper)
    {
        _complaintRepository = complaintRepository;
        _unitOfWork = unitOfWork;
        _mapper = mapper;
    }

    public async Task<Result<ComplaintDetailDto>> Handle(UpdateComplaintStatusCommand request, CancellationToken cancellationToken)
    {
        var complaint = await _complaintRepository.GetByIdAsync(request.Data.ComplaintId, cancellationToken, includeComments: true);
        if (complaint == null)
        {
            return Result<ComplaintDetailDto>.Failure("Complaint not found.");
        }

        complaint.UpdateStatus(request.Data.Status, request.Data.ResolutionSummary);
        
        await _complaintRepository.UpdateAsync(complaint, cancellationToken);
        await _unitOfWork.SaveChangesAsync(cancellationToken);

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
