using System.Collections.Generic;

namespace CampusLifeOS.Domain.Models;

public record TransportStatsModel(
    int TotalRoutes,
    int ActiveBusesCount,
    int TotalPassHoldersCount,
    decimal TotalMonthlyRevenue,
    Dictionary<string, double> RouteOccupancyRates);
