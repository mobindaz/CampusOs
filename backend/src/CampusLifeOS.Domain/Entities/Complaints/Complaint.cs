using System;
using System.Collections.Generic;
using CampusLifeOS.Domain.Common;
using CampusLifeOS.Domain.Enumerations;
using CampusLifeOS.Domain.Events.Complaints;

namespace CampusLifeOS.Domain.Entities.Complaints;

/// <summary>
/// Represents a complaint entity in the system.
/// </summary>
public class Complaint : AuditableEntity
{
    private readonly List<ComplaintComment> _comments = new();

    private Complaint() { } // Required for EF Core

    public string TicketNumber { get; private set; } = string.Empty;
    public string Title { get; private set; } = string.Empty;
    public string Description { get; private set; } = string.Empty;
    public ComplaintCategory Category { get; private set; }
    public ComplaintPriority Priority { get; private set; }
    public ComplaintStatus Status { get; private set; }
    
    public Guid ComplainantId { get; private set; }
    public string ComplainantName { get; private set; } = string.Empty;
    public string ComplainantEmail { get; private set; } = string.Empty;
    public string ComplainantRole { get; private set; } = string.Empty;
    
    public Guid? AssignedToUserId { get; private set; }
    public string? AssignedToName { get; private set; }
    public Guid? TargetDepartmentId { get; private set; }
    
    public string? AttachmentUrl { get; private set; }
    public string? ResolutionSummary { get; private set; }
    public DateTime? ResolvedAt { get; private set; }
    
    public bool IsAnonymous { get; private set; }

    public IReadOnlyCollection<ComplaintComment> Comments => _comments.AsReadOnly();

    public static Complaint Create(
        string ticketNumber, 
        string title, 
        string description, 
        ComplaintCategory category, 
        ComplaintPriority priority, 
        Guid complainantId, 
        string complainantName, 
        string complainantEmail, 
        string complainantRole, 
        bool isAnonymous = false, 
        string? attachmentUrl = null, 
        Guid? targetDepartmentId = null)
    {
        var complaint = new Complaint
        {
            Id = Guid.NewGuid(),
            TicketNumber = ticketNumber,
            Title = title,
            Description = description,
            Category = category,
            Priority = priority,
            Status = ComplaintStatus.Open,
            ComplainantId = complainantId,
            ComplainantName = isAnonymous ? "Anonymous" : complainantName,
            ComplainantEmail = complainantEmail,
            ComplainantRole = complainantRole,
            IsAnonymous = isAnonymous,
            AttachmentUrl = attachmentUrl,
            TargetDepartmentId = targetDepartmentId
        };

        complaint.AddDomainEvent(new ComplaintFiledDomainEvent(complaint.Id, complaint.TicketNumber, complaint.Title, complaint.Category));

        return complaint;
    }

    public void AssignTo(Guid userId, string name)
    {
        AssignedToUserId = userId;
        AssignedToName = name;
        Status = ComplaintStatus.InProgress;
    }

    public void UpdateStatus(ComplaintStatus status, string? resolutionSummary = null)
    {
        var oldStatus = Status;
        Status = status;

        if (status == ComplaintStatus.Resolved || status == ComplaintStatus.Closed || status == ComplaintStatus.Rejected)
        {
            ResolvedAt = DateTime.UtcNow;
            ResolutionSummary = resolutionSummary;
        }

        AddDomainEvent(new ComplaintStatusUpdatedDomainEvent(Id, TicketNumber, oldStatus, status));
    }

    public void UpdatePriority(ComplaintPriority priority)
    {
        Priority = priority;
    }

    internal void AddComment(ComplaintComment comment)
    {
        _comments.Add(comment);
    }
}
