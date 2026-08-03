using CampusLifeOS.Domain.Enumerations;

namespace CampusLifeOS.Domain.Models;

public record RoomAllocationSearchParams(
    string? SearchTerm = null,
    Guid? HostelBlockId = null,
    AllocationStatus? Status = null,
    int PageNumber = 1,
    int PageSize = 20,
    string SortBy = "CreatedAt",
    bool SortDescending = true
);
