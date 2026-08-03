using System.Collections.Generic;

namespace CampusLifeOS.Domain.Models;

public record ComplaintStatsModel(
    int TotalComplaints,
    int OpenCount,
    int InProgressCount,
    int ResolvedCount,
    int RejectedCount,
    double AvgResolutionTimeHours,
    Dictionary<string, int> CategoryBreakdown,
    Dictionary<string, int> PriorityBreakdown
);
