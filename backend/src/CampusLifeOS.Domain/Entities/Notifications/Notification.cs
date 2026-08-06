using System;
using System.Collections.Generic;
using CampusLifeOS.Domain.Common;
using CampusLifeOS.Domain.Enumerations;

namespace CampusLifeOS.Domain.Entities.Notifications;

public class Notification : AuditableEntity
{
    private readonly List<NotificationRecipient> _recipients = new();

    public string Title { get; private set; } = string.Empty;
    public string Message { get; private set; } = string.Empty;
    public NotificationType NotificationType { get; private set; }
    public NotificationPriority Priority { get; private set; }
    public NotificationChannel Channel { get; private set; }
    public NotificationTargetType TargetType { get; private set; }
    
    public Guid? TargetId { get; private set; }
    public string ChannelFlagsJson { get; private set; } = "[\"InApp\",\"Email\"]"; // InApp, Email, SMS, Push, WhatsApp
    public Guid? TargetDepartmentId { get; private set; }
    public int? TargetSemester { get; private set; }
    public string? TargetRole { get; private set; } // "Student" | "Faculty" | "Parent"
    public string? WhatsAppTemplateId { get; private set; }
    public DateTime? ScheduledAt { get; private set; }
    public DateTime? SentAt { get; private set; }
    public DateTime? ExpiresAt { get; private set; }
    
    public bool IsBroadcast { get; private set; }
    public string? Metadata { get; private set; }

    public IReadOnlyCollection<NotificationRecipient> Recipients => _recipients.AsReadOnly();

    public bool IsExpired => ExpiresAt.HasValue && ExpiresAt.Value < DateTime.UtcNow;

    private Notification() { }

    public static Notification Create(
        string title, 
        string message, 
        NotificationType notificationType, 
        NotificationPriority priority, 
        NotificationChannel channel, 
        NotificationTargetType targetType, 
        Guid senderUserId, 
        string senderName, 
        Guid? targetId = null, 
        string? targetName = null, 
        string? actionUrl = null, 
        DateTime? scheduledAt = null, 
        DateTime? expiresAt = null, 
        string? metadata = null)
    {
        return new Notification
        {
            Id = Guid.NewGuid(),
            Title = title,
            Message = message,
            NotificationType = notificationType,
            Priority = priority,
            Channel = channel,
            TargetType = targetType,
            SenderUserId = senderUserId,
            SenderName = senderName,
            TargetId = targetId,
            TargetName = targetName,
            ActionUrl = actionUrl,
            ScheduledAt = scheduledAt,
            ExpiresAt = expiresAt,
            Metadata = metadata,
            IsBroadcast = targetType is NotificationTargetType.AllStudents or NotificationTargetType.AllFaculty or NotificationTargetType.Everyone,
            CreatedAt = DateTime.UtcNow
        };
    }

    public void Update(
        string title, 
        string message, 
        NotificationType notificationType, 
        NotificationPriority priority, 
        NotificationChannel channel, 
        string? actionUrl = null, 
        DateTime? expiresAt = null)
    {
        Title = title;
        Message = message;
        NotificationType = notificationType;
        Priority = priority;
        Channel = channel;
        ActionUrl = actionUrl;
        ExpiresAt = expiresAt;
        UpdatedAt = DateTime.UtcNow;
    }

    public void MarkAsSent()
    {
        SentAt = DateTime.UtcNow;
    }

    public void Schedule(DateTime scheduledAt)
    {
        ScheduledAt = scheduledAt;
    }
}
