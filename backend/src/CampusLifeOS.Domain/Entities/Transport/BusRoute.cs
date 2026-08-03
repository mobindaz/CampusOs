using System;
using System.Collections.Generic;
using CampusLifeOS.Domain.Common;
using CampusLifeOS.Domain.Enumerations;
using CampusLifeOS.Domain.Events.Transport;

namespace CampusLifeOS.Domain.Entities.Transport;

public class BusRoute : AuditableEntity
{
    public string RouteName { get; private set; } = string.Empty;
    public string RouteNumber { get; private set; } = string.Empty;
    public string StartPoint { get; private set; } = string.Empty;
    public string EndPoint { get; private set; } = string.Empty;
    public string Stops { get; private set; } = string.Empty;
    public decimal DistanceKm { get; private set; }
    public decimal MonthlyFee { get; private set; }
    public string MorningPickUpTime { get; private set; } = string.Empty;
    public string EveningDropTime { get; private set; } = string.Empty;
    public int TotalSeats { get; private set; }
    public int AvailableSeats { get; private set; }
    public string? AssignedVehicleNumber { get; private set; }
    public string? DriverName { get; private set; }
    public string? DriverPhone { get; private set; }
    public VehicleStatus Status { get; private set; }
    public ICollection<BusPass> Passes { get; private set; } = new List<BusPass>();

    private BusRoute() { }

    public static BusRoute Create(
        string routeName,
        string routeNumber,
        string startPoint,
        string endPoint,
        string stops,
        decimal distanceKm,
        decimal monthlyFee,
        string morningPickUpTime,
        string eveningDropTime,
        int totalSeats,
        string? assignedVehicleNumber = null,
        string? driverName = null,
        string? driverPhone = null)
    {
        var route = new BusRoute
        {
            Id = Guid.NewGuid(),
            RouteName = routeName,
            RouteNumber = routeNumber,
            StartPoint = startPoint,
            EndPoint = endPoint,
            Stops = stops,
            DistanceKm = distanceKm,
            MonthlyFee = monthlyFee,
            MorningPickUpTime = morningPickUpTime,
            EveningDropTime = eveningDropTime,
            TotalSeats = totalSeats,
            AvailableSeats = totalSeats,
            AssignedVehicleNumber = assignedVehicleNumber,
            DriverName = driverName,
            DriverPhone = driverPhone,
            Status = VehicleStatus.Active
        };

        route.AddDomainEvent(new BusRouteCreatedDomainEvent(route.Id, route.RouteNumber, route.RouteName));
        return route;
    }

    public void Update(
        string routeName,
        string routeNumber,
        string startPoint,
        string endPoint,
        string stops,
        decimal distanceKm,
        decimal monthlyFee,
        string morningPickUpTime,
        string eveningDropTime,
        int totalSeats,
        string? assignedVehicleNumber,
        string? driverName,
        string? driverPhone,
        VehicleStatus status)
    {
        RouteName = routeName;
        RouteNumber = routeNumber;
        StartPoint = startPoint;
        EndPoint = endPoint;
        Stops = stops;
        DistanceKm = distanceKm;
        MonthlyFee = monthlyFee;
        MorningPickUpTime = morningPickUpTime;
        EveningDropTime = eveningDropTime;
        
        // Adjust available seats if total seats change
        var diff = totalSeats - TotalSeats;
        TotalSeats = totalSeats;
        AvailableSeats += diff;

        AssignedVehicleNumber = assignedVehicleNumber;
        DriverName = driverName;
        DriverPhone = driverPhone;
        Status = status;
    }

    public void DecrementAvailableSeats()
    {
        if (AvailableSeats > 0)
        {
            AvailableSeats--;
        }
    }

    public void IncrementAvailableSeats()
    {
        if (AvailableSeats < TotalSeats)
        {
            AvailableSeats++;
        }
    }
}
