using CampusLifeOS.Domain.Enumerations;

namespace CampusLifeOS.Application.Features.Notifications.DTOs;

public record UpdateNotificationTemplateDto(
    string TemplateName,
    string Subject,
    string Body,
    NotificationType NotificationType,
    NotificationChannel Channel
);
