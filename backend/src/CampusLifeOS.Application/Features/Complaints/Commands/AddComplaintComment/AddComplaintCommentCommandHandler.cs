using System;
using System.Threading;
using System.Threading.Tasks;
using CampusLifeOS.Application.Common.Interfaces;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Complaints.DTOs;
using CampusLifeOS.Domain.Entities.Complaints;
using CampusLifeOS.Domain.Interfaces;
using MediatR;

namespace CampusLifeOS.Application.Features.Complaints.Commands.AddComplaintComment;

public class AddComplaintCommentCommandHandler : IRequestHandler<AddComplaintCommentCommand, Result<ComplaintCommentDto>>
{
    private readonly IComplaintRepository _complaintRepository;
    private readonly IComplaintCommentRepository _commentRepository;
    private readonly IUnitOfWork _unitOfWork;
    private readonly ICurrentUserService _currentUserService;

    public AddComplaintCommentCommandHandler(
        IComplaintRepository complaintRepository,
        IComplaintCommentRepository commentRepository,
        IUnitOfWork unitOfWork,
        ICurrentUserService currentUserService)
    {
        _complaintRepository = complaintRepository;
        _commentRepository = commentRepository;
        _unitOfWork = unitOfWork;
        _currentUserService = currentUserService;
    }

    public async Task<Result<ComplaintCommentDto>> Handle(AddComplaintCommentCommand request, CancellationToken cancellationToken)
    {
        var complaint = await _complaintRepository.GetByIdAsync(request.Data.ComplaintId, cancellationToken);
        if (complaint == null)
        {
            return Result<ComplaintCommentDto>.Failure("Complaint not found.");
        }

        var currentUserId = _currentUserService.UserId ?? Guid.Empty;
        var userName = _currentUserService.Name ?? "Unknown";
        var userRole = _currentUserService.Role ?? "User";

        var comment = ComplaintComment.Create(
            complaint.Id,
            currentUserId,
            userName,
            userRole,
            request.Data.CommentText,
            request.Data.IsInternalNote,
            request.Data.AttachmentUrl
        );

        await _commentRepository.AddAsync(comment, cancellationToken);
        await _unitOfWork.SaveChangesAsync(cancellationToken);

        var dto = new ComplaintCommentDto(
            comment.Id,
            comment.ComplaintId,
            comment.UserId,
            comment.UserName,
            comment.UserRole,
            comment.CommentText,
            comment.AttachmentUrl,
            comment.IsInternalNote,
            comment.CreatedAt
        );

        return Result<ComplaintCommentDto>.Success(dto);
    }
}
