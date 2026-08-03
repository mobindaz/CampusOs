using System.Collections.Generic;

namespace CampusLifeOS.Domain.Models;

public record NotificationStatsModel(
    int TotalNotifications,
    int TotalSentToday,
    int TotalUnreadGlobal,
    int TotalBroadcasts,
    Dictionary<string, int> ChannelDistribution,
    Dictionary<string, int> PriorityDistribution
);
