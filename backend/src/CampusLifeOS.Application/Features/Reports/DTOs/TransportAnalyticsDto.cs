namespace CampusLifeOS.Application.Features.Reports.DTOs;

using System.Collections.Generic;
using CampusLifeOS.Domain.Models;

public record TransportAnalyticsDto(
    int TotalRoutes,
    int ActiveBusesCount,
    int TotalPassesGenerated,
    int ActivePassesCount,
    List<RouteOccupancyModel> RouteOccupancy
);
