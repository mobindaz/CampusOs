using System;
using System.Collections.Generic;
using CampusLifeOS.Domain.Enumerations;

namespace CampusLifeOS.Application.Features.Complaints.DTOs;

public record ComplaintDetailDto(
    Guid Id,
    string TicketNumber,
    string Title,
    string Description,
    ComplaintCategory Category,
    string CategoryLabel,
    ComplaintPriority Priority,
    string PriorityLabel,
    ComplaintStatus Status,
    string StatusLabel,
    string ComplainantName,
    string ComplainantEmail,
    string ComplainantRole,
    string? AssignedToName,
    bool IsAnonymous,
    DateTime CreatedAt,
    string? AttachmentUrl,
    string? ResolutionSummary,
    DateTime? ResolvedAt,
    IReadOnlyList<ComplaintCommentDto> Comments
);
