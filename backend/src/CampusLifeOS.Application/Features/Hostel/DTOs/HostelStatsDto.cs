namespace CampusLifeOS.Application.Features.Hostel.DTOs;

public record HostelStatsDto(
    int TotalBlocks,
    int TotalBeds,
    int OccupiedBeds,
    int AvailableBeds,
    double OccupancyRatePercentage,
    decimal MonthlyRevenue,
    Dictionary<string, double> BlockOccupancies
);
