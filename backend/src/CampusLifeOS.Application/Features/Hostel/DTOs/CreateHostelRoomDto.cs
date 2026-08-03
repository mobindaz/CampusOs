using CampusLifeOS.Domain.Enumerations;

namespace CampusLifeOS.Application.Features.Hostel.DTOs;

public record CreateHostelRoomDto(
    Guid HostelBlockId,
    string BlockName,
    string RoomNumber,
    int Floor,
    RoomType RoomType,
    int Capacity,
    decimal MonthlyRent,
    bool HasAC,
    bool HasAttachedBathroom
);
