namespace CampusLifeOS.Domain.Models;

using System;

public record RouteOccupancyModel(
    Guid RouteId,
    string RouteNumber,
    string RouteName,
    int Capacity,
    int OccupiedSeats,
    double OccupancyPercentage
);
