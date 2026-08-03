using System;

namespace CampusLifeOS.Application.Features.Complaints.DTOs;

public record ComplaintCommentDto(
    Guid Id,
    Guid ComplaintId,
    Guid UserId,
    string UserName,
    string UserRole,
    string CommentText,
    string? AttachmentUrl,
    bool IsInternalNote,
    DateTime CreatedAt
);
