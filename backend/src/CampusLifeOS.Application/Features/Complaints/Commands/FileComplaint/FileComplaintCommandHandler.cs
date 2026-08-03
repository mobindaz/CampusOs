using System;
using System.Threading;
using System.Threading.Tasks;
using CampusLifeOS.Application.Common.Interfaces;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Complaints.DTOs;
using CampusLifeOS.Domain.Entities.Complaints;
using CampusLifeOS.Domain.Interfaces;
using MediatR;
using AutoMapper;
using System.Collections.Generic;

namespace CampusLifeOS.Application.Features.Complaints.Commands.FileComplaint;

public class FileComplaintCommandHandler : IRequestHandler<FileComplaintCommand, Result<ComplaintDetailDto>>
{
    private readonly IComplaintRepository _complaintRepository;
    private readonly IUnitOfWork _unitOfWork;
    private readonly ICurrentUserService _currentUserService;
    private readonly IMapper _mapper;

    public FileComplaintCommandHandler(
        IComplaintRepository complaintRepository, 
        IUnitOfWork unitOfWork, 
        ICurrentUserService currentUserService,
        IMapper mapper)
    {
        _complaintRepository = complaintRepository;
        _unitOfWork = unitOfWork;
        _currentUserService = currentUserService;
        _mapper = mapper;
    }

    public async Task<Result<ComplaintDetailDto>> Handle(FileComplaintCommand request, CancellationToken cancellationToken)
    {
        var currentUserId = _currentUserService.UserId ?? Guid.Empty; // Should be handled by auth middleware
        var complainantName = _currentUserService.Name ?? "Unknown";
        var complainantEmail = _currentUserService.Email ?? "unknown@example.com";
        var complainantRole = _currentUserService.Role ?? "Student";

        var ticketNumber = await _complaintRepository.GetNextTicketNumberAsync(DateTime.UtcNow.Year, cancellationToken);

        var complaint = Complaint.Create(
            ticketNumber,
            request.Data.Title,
            request.Data.Description,
            request.Data.Category,
            request.Data.Priority,
            currentUserId,
            complainantName,
            complainantEmail,
            complainantRole,
            request.Data.IsAnonymous,
            request.Data.AttachmentUrl,
            request.Data.TargetDepartmentId
        );

        await _complaintRepository.AddAsync(complaint, cancellationToken);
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
            new List<ComplaintCommentDto>()
        );

        return Result<ComplaintDetailDto>.Success(dto);
    }
}
