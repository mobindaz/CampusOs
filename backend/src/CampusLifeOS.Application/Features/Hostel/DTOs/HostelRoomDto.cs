using CampusLifeOS.Domain.Enumerations;

namespace CampusLifeOS.Application.Features.Hostel.DTOs;

public record HostelRoomDto(
    Guid Id,
    Guid HostelBlockId,
    string BlockName,
    string RoomNumber,
    int Floor,
    RoomType RoomType,
    string RoomTypeLabel,
    int Capacity,
    int OccupiedCount,
    decimal MonthlyRent,
    RoomStatus Status,
    string StatusLabel,
    bool HasAC,
    bool HasAttachedBathroom
);
