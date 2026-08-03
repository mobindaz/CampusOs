namespace CampusLifeOS.Application.Features.Reports.DTOs;

using System.Collections.Generic;

public record ComplaintsAnalyticsDto(
    int TotalComplaints,
    int ResolvedCount,
    int PendingCount,
    decimal AverageResolutionDays,
    double ResolutionSlaPercentage,
    Dictionary<string, int> CategoryBreakdown
);
