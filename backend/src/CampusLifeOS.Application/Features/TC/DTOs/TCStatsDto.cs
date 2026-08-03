namespace CampusLifeOS.Application.Features.TC.DTOs;

public record TCStatsDto(
    int TotalApplications,
    int InClearanceCount,
    int DuesPendingCount,
    int ApprovedCount,
    int IssuedCount,
    decimal AverageProcessingDays
);
