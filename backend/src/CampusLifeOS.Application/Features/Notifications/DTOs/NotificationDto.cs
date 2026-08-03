using System;
using CampusLifeOS.Domain.Enumerations;

namespace CampusLifeOS.Application.Features.Notifications.DTOs;

public record NotificationDto(
    Guid Id,
    string Title,
    string Message,
    NotificationType NotificationType,
    string NotificationTypeLabel,
    NotificationPriority Priority,
    string PriorityLabel,
    NotificationChannel Channel,
    string ChannelLabel,
    NotificationTargetType TargetType,
    string TargetTypeLabel,
    Guid? TargetId,
    string? TargetName,
    Guid SenderUserId,
    string SenderName,
    string? ActionUrl,
    DateTime? ScheduledAt,
    DateTime? SentAt,
    DateTime? ExpiresAt,
    bool IsBroadcast,
    bool IsExpired,
    int RecipientCount,
    DateTime CreatedAt
);
