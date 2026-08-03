using CampusLifeOS.Domain.Enumerations;

namespace CampusLifeOS.Application.Features.Hostel.DTOs;

public record HostelBlockDto(
    Guid Id,
    string BlockName,
    string BlockCode,
    HostelType HostelType,
    string HostelTypeLabel,
    string WardenName,
    string WardenPhone,
    string WardenEmail,
    int TotalFloors,
    int TotalRooms,
    int TotalCapacity,
    int OccupiedBeds,
    string Address
);
