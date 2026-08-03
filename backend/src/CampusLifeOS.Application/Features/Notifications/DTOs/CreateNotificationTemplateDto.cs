using CampusLifeOS.Domain.Enumerations;

namespace CampusLifeOS.Application.Features.Notifications.DTOs;

public record CreateNotificationTemplateDto(
    string TemplateCode,
    string TemplateName,
    string Subject,
    string Body,
    NotificationType NotificationType,
    NotificationChannel Channel
);
