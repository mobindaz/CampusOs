using System;
using CampusLifeOS.Domain.Enumerations;

namespace CampusLifeOS.Application.Features.Notifications.DTOs;

public record NotificationRecipientDto(
    Guid Id,
    Guid NotificationId,
    string NotificationTitle,
    string NotificationMessage,
    NotificationType NotificationType,
    string NotificationTypeLabel,
    NotificationPriority Priority,
    string PriorityLabel,
    string? ActionUrl,
    Guid UserId,
    string UserName,
    string UserEmail,
    bool IsRead,
    DateTime? ReadAt,
    bool IsArchived,
    DateTime? ArchivedAt,
    bool IsDismissed,
    DateTime? DismissedAt,
    DateTime CreatedAt
);
