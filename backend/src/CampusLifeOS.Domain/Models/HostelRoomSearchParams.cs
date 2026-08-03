using CampusLifeOS.Domain.Enumerations;

namespace CampusLifeOS.Domain.Models;

public record HostelRoomSearchParams(
    string? SearchTerm = null,
    Guid? HostelBlockId = null,
    RoomType? RoomType = null,
    RoomStatus? Status = null,
    bool? HasAC = null,
    int PageNumber = 1,
    int PageSize = 20,
    string SortBy = "RoomNumber",
    bool SortDescending = false
);
