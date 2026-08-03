using System;
using CampusLifeOS.Domain.Enumerations;

namespace CampusLifeOS.Domain.Models;

public record NotificationSearchParams(
    string? SearchTerm = null,
    NotificationType? NotificationType = null,
    NotificationPriority? Priority = null,
    NotificationChannel? Channel = null,
    NotificationTargetType? TargetType = null,
    Guid? SenderUserId = null,
    DateTime? DateFrom = null,
    DateTime? DateTo = null,
    int PageNumber = 1,
    int PageSize = 20,
    string SortBy = "CreatedAt",
    bool SortDescending = true
);
