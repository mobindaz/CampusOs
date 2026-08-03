using CampusLifeOS.Domain.Enumerations;

namespace CampusLifeOS.Application.Features.Transport.DTOs;

public record UpdateBusRouteDto(
    string RouteName,
    string RouteNumber,
    string StartPoint,
    string EndPoint,
    string Stops,
    decimal DistanceKm,
    decimal MonthlyFee,
    string MorningPickUpTime,
    string EveningDropTime,
    int TotalSeats,
    string? AssignedVehicleNumber,
    string? DriverName,
    string? DriverPhone,
    VehicleStatus Status);
