using System;
using CampusLifeOS.Domain.Enumerations;

namespace CampusLifeOS.Application.Features.Notifications.DTOs;

public record CreateNotificationDto(
    string Title,
    string Message,
    NotificationType NotificationType,
    NotificationPriority Priority,
    NotificationChannel Channel,
    NotificationTargetType TargetType,
    Guid? TargetId = null,
    string? TargetName = null,
    string? ActionUrl = null,
    DateTime? ScheduledAt = null,
    DateTime? ExpiresAt = null,
    string? Metadata = null
);
