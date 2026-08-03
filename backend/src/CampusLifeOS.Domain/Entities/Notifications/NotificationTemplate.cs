using System;
using CampusLifeOS.Domain.Common;
using CampusLifeOS.Domain.Enumerations;

namespace CampusLifeOS.Domain.Entities.Notifications;

public class NotificationTemplate : AuditableEntity
{
    public string TemplateCode { get; private set; } = string.Empty;
    public string TemplateName { get; private set; } = string.Empty;
    public string Subject { get; private set; } = string.Empty;
    public string Body { get; private set; } = string.Empty;
    public NotificationType NotificationType { get; private set; }
    public NotificationChannel Channel { get; private set; }
    public bool IsActive { get; private set; }

    private NotificationTemplate() { }

    public static NotificationTemplate Create(string templateCode, string templateName, string subject, string body, NotificationType notificationType, NotificationChannel channel)
    {
        return new NotificationTemplate
        {
            Id = Guid.NewGuid(),
            TemplateCode = templateCode,
            TemplateName = templateName,
            Subject = subject,
            Body = body,
            NotificationType = notificationType,
            Channel = channel,
            IsActive = true,
            CreatedAt = DateTime.UtcNow
        };
    }

    public void Update(string templateName, string subject, string body, NotificationType notificationType, NotificationChannel channel)
    {
        TemplateName = templateName;
        Subject = subject;
        Body = body;
        NotificationType = notificationType;
        Channel = channel;
        UpdatedAt = DateTime.UtcNow;
    }

    public void Activate()
    {
        IsActive = true;
        UpdatedAt = DateTime.UtcNow;
    }

    public void Deactivate()
    {
        IsActive = false;
        UpdatedAt = DateTime.UtcNow;
    }
}
