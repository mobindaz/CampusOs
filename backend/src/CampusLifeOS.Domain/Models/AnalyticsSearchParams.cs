namespace CampusLifeOS.Domain.Models;

using System;
using CampusLifeOS.Domain.Enumerations;

public record AnalyticsSearchParams(
    Guid? DepartmentId = null,
    DateTime? DateFrom = null,
    DateTime? DateTo = null,
    TimePeriod? TimePeriod = null,
    string? Role = null
);
