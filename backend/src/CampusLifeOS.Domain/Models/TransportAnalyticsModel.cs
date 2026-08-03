namespace CampusLifeOS.Domain.Models;

using System.Collections.Generic;

public record TransportAnalyticsModel(
    int TotalRoutes,
    int ActiveBusesCount,
    int TotalPassesGenerated,
    int ActivePassesCount,
    List<RouteOccupancyModel> RouteOccupancy
);
