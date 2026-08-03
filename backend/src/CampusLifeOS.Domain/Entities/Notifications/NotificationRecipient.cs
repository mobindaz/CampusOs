using System;
using CampusLifeOS.Domain.Common;

namespace CampusLifeOS.Domain.Entities.Notifications;

public class NotificationRecipient : BaseEntity
{
    public Guid NotificationId { get; private set; }
    public Notification Notification { get; private set; } = null!;
    
    public Guid UserId { get; private set; }
    public string UserName { get; private set; } = string.Empty;
    public string UserEmail { get; private set; } = string.Empty;
    
    public bool IsRead { get; private set; }
    public DateTime? ReadAt { get; private set; }
    
    public bool IsArchived { get; private set; }
    public DateTime? ArchivedAt { get; private set; }
    
    public bool IsDismissed { get; private set; }
    public DateTime? DismissedAt { get; private set; }

    private NotificationRecipient() { }

    public static NotificationRecipient Create(Guid notificationId, Guid userId, string userName, string userEmail)
    {
        return new NotificationRecipient
        {
            Id = Guid.NewGuid(),
            NotificationId = notificationId,
            UserId = userId,
            UserName = userName,
            UserEmail = userEmail,
            CreatedAt = DateTime.UtcNow
        };
    }

    public void MarkAsRead()
    {
        if (IsRead) return;
        IsRead = true;
        ReadAt = DateTime.UtcNow;
    }

    public void Archive()
    {
        if (IsArchived) return;
        IsArchived = true;
        ArchivedAt = DateTime.UtcNow;
    }

    public void Dismiss()
    {
        if (IsDismissed) return;
        IsDismissed = true;
        DismissedAt = DateTime.UtcNow;
    }

    public void MarkAsUnread()
    {
        IsRead = false;
        ReadAt = null;
    }
}
