using System;
using CampusLifeOS.Domain.Enumerations;

namespace CampusLifeOS.Application.Features.Notifications.DTOs;

public record NotificationExportDto(
    string Title,
    NotificationType NotificationType,
    NotificationPriority Priority,
    NotificationChannel Channel,
    NotificationTargetType TargetType,
    string SenderName,
    DateTime? SentAt,
    int RecipientCount,
    bool IsExpired
);
