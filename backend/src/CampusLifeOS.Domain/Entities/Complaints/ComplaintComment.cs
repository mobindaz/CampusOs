using System;
using CampusLifeOS.Domain.Common;

namespace CampusLifeOS.Domain.Entities.Complaints;

/// <summary>
/// Represents a comment on a complaint.
/// </summary>
public class ComplaintComment : BaseEntity
{
    private ComplaintComment() { } // Required for EF Core

    public Guid ComplaintId { get; private set; }
    public Complaint Complaint { get; private set; } = null!;
    
    public Guid UserId { get; private set; }
    public string UserName { get; private set; } = string.Empty;
    public string UserRole { get; private set; } = string.Empty;
    
    public string CommentText { get; private set; } = string.Empty;
    public string? AttachmentUrl { get; private set; }
    public bool IsInternalNote { get; private set; }

    public static ComplaintComment Create(
        Guid complaintId, 
        Guid userId, 
        string userName, 
        string userRole, 
        string commentText, 
        bool isInternalNote = false, 
        string? attachmentUrl = null)
    {
        return new ComplaintComment
        {
            Id = Guid.NewGuid(),
            ComplaintId = complaintId,
            UserId = userId,
            UserName = userName,
            UserRole = userRole,
            CommentText = commentText,
            IsInternalNote = isInternalNote,
            AttachmentUrl = attachmentUrl
        };
    }
}
