using System;
using System.Collections.Generic;
using CampusLifeOS.Domain.Enumerations;

namespace CampusLifeOS.Application.Features.Transport.DTOs;

public record BusRouteDto(
    Guid Id,
    string RouteName,
    string RouteNumber,
    string StartPoint,
    string EndPoint,
    string Stops,
    List<string> StopsList,
    decimal DistanceKm,
    decimal MonthlyFee,
    string MorningPickUpTime,
    string EveningDropTime,
    int TotalSeats,
    int AvailableSeats,
    string? AssignedVehicleNumber,
    string? DriverName,
    string? DriverPhone,
    VehicleStatus Status,
    string StatusLabel,
    int ActivePassCount,
    DateTime CreatedAt);
