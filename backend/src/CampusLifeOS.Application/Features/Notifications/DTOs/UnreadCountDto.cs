using System;

namespace CampusLifeOS.Application.Features.Notifications.DTOs;

public record UnreadCountDto(
    Guid UserId,
    int UnreadCount
);
