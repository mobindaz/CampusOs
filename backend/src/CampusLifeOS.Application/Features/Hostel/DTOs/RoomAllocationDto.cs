using CampusLifeOS.Domain.Enumerations;

namespace CampusLifeOS.Application.Features.Hostel.DTOs;

public record RoomAllocationDto(
    Guid Id,
    string AllocationNumber,
    Guid StudentId,
    string StudentEnrollmentNumber,
    string StudentName,
    string StudentEmail,
    string StudentDepartment,
    Guid HostelBlockId,
    string BlockName,
    Guid HostelRoomId,
    string RoomNumber,
    int BedNumber,
    DateOnly AllocatedFrom,
    DateOnly AllocatedTo,
    decimal MonthlyRent,
    bool FeePaid,
    AllocationStatus Status,
    string StatusLabel,
    DateTimeOffset CreatedAt
);
