namespace CampusLifeOS.Application.Features.Transport.DTOs;

public record TransportExportDto(
    string RouteNumber,
    string RouteName,
    string StartPoint,
    string EndPoint,
    decimal MonthlyFee,
    string MorningPickUpTime,
    string? DriverName,
    string? AssignedVehicleNumber,
    int TotalSeats,
    int AvailableSeats);
