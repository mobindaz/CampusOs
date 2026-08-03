namespace CampusLifeOS.Domain.Models;

public record HostelStatsModel(
    int TotalBlocks,
    int TotalBeds,
    int OccupiedBeds,
    int AvailableBeds,
    double OccupancyRatePercentage,
    decimal MonthlyRevenue,
    Dictionary<string, double> BlockOccupancies
);
