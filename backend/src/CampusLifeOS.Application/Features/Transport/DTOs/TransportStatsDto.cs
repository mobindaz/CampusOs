using System.Collections.Generic;

namespace CampusLifeOS.Application.Features.Transport.DTOs;

public record TransportStatsDto(
    int TotalRoutes,
    int ActiveBusesCount,
    int TotalPassHoldersCount,
    decimal TotalMonthlyRevenue,
    Dictionary<string, double> RouteOccupancyRates);
