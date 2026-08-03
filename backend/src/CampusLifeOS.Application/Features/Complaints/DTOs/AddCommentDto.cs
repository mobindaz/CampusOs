using System;

namespace CampusLifeOS.Application.Features.Complaints.DTOs;

public record AddCommentDto(
    Guid ComplaintId,
    string CommentText,
    bool IsInternalNote,
    string? AttachmentUrl = null
);
