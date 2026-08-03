using System;
using CampusLifeOS.Domain.Enumerations;

namespace CampusLifeOS.Application.Features.Notifications.DTOs;

public record NotificationTemplateDto(
    Guid Id,
    string TemplateCode,
    string TemplateName,
    string Subject,
    string Body,
    NotificationType NotificationType,
    string NotificationTypeLabel,
    NotificationChannel Channel,
    string ChannelLabel,
    bool IsActive
);
