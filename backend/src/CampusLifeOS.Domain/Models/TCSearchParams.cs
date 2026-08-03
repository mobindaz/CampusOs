using System;
using CampusLifeOS.Domain.Enumerations;

namespace CampusLifeOS.Domain.Models;

public record TCSearchParams(
    string? SearchTerm = null,
    TCStatus? Status = null,
    ClearanceStageType? StageType = null,
    Guid? PendingForUserId = null,
    DateTime? DateFrom = null,
    DateTime? DateTo = null,
    int PageNumber = 1,
    int PageSize = 20,
    string SortBy = "DateOfApplication",
    bool SortDescending = true
);
