using System;
using CampusLifeOS.Domain.Enumerations;

namespace CampusLifeOS.Domain.Models;

public record EventSearchParams(
    string? SearchTerm = null,
    EventType? EventType = null,
    EventStatus? Status = null,
    Guid? DepartmentId = null,
    bool? IsOnline = null,
    DateTime? DateFrom = null,
    DateTime? DateTo = null,
    int PageNumber = 1,
    int PageSize = 20,
    string SortBy = "StartDateTime",
    bool SortDescending = true
);
