namespace CampusLifeOS.Domain.Models;

using System.Collections.Generic;

public record ComplaintsAnalyticsModel(
    int TotalComplaints,
    int ResolvedCount,
    int PendingCount,
    decimal AverageResolutionDays,
    double ResolutionSlaPercentage,
    Dictionary<string, int> CategoryBreakdown
);
