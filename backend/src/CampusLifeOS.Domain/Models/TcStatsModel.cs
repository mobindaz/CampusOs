namespace CampusLifeOS.Domain.Models;

public record TCStatsModel(
    int TotalApplications,
    int InClearanceCount,
    int DuesPendingCount,
    int ApprovedCount,
    int IssuedCount,
    decimal AverageProcessingDays
);
