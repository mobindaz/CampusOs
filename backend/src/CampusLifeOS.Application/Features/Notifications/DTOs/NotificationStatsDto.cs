using System.Collections.Generic;

namespace CampusLifeOS.Application.Features.Notifications.DTOs;

public record NotificationStatsDto(
    int TotalNotifications,
    int TotalSentToday,
    int TotalUnreadGlobal,
    int TotalBroadcasts,
    Dictionary<string, int> ChannelDistribution,
    Dictionary<string, int> PriorityDistribution
);
