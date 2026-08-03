using CampusLifeOS.Domain.Enumerations;

namespace CampusLifeOS.Application.Features.Hostel.DTOs;

public record CreateHostelBlockDto(
    string BlockName,
    string BlockCode,
    HostelType HostelType,
    string WardenName,
    string WardenPhone,
    string WardenEmail,
    int TotalFloors,
    int TotalRooms,
    int TotalCapacity,
    string Address
);
