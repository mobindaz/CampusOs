using CampusLifeOS.Domain.Enumerations;

namespace CampusLifeOS.Domain.Models;

public record BusRouteSearchParams(
    string? SearchTerm = null,
    VehicleStatus? Status = null,
    decimal? MinFee = null,
    decimal? MaxFee = null,
    int PageNumber = 1,
    int PageSize = 20,
    string SortBy = "RouteNumber",
    bool SortDescending = false);
