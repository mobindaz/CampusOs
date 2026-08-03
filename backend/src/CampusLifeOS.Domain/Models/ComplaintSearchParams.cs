using System;
using CampusLifeOS.Domain.Enumerations;

namespace CampusLifeOS.Domain.Models;

public record ComplaintSearchParams(
    string? SearchTerm = null,
    ComplaintCategory? Category = null,
    ComplaintPriority? Priority = null,
    ComplaintStatus? Status = null,
    Guid? ComplainantId = null,
    Guid? AssignedToUserId = null,
    int PageNumber = 1,
    int PageSize = 20,
    string SortBy = "CreatedAt",
    bool SortDescending = true
);
