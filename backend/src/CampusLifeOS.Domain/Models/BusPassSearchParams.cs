using System;
using CampusLifeOS.Domain.Enumerations;

namespace CampusLifeOS.Domain.Models;

public record BusPassSearchParams(
    string? SearchTerm = null,
    Guid? BusRouteId = null,
    PassStatus? Status = null,
    int PageNumber = 1,
    int PageSize = 20,
    string SortBy = "CreatedAt",
    bool SortDescending = true);
