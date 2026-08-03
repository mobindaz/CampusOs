using System.Collections.Generic;

namespace CampusLifeOS.Application.Features.Complaints.DTOs;

public record ComplaintStatsDto(
    int TotalComplaints,
    int OpenCount,
    int InProgressCount,
    int ResolvedCount,
    int RejectedCount,
    double AvgResolutionTimeHours,
    Dictionary<string, int> CategoryBreakdown,
    Dictionary<string, int> PriorityBreakdown
);
