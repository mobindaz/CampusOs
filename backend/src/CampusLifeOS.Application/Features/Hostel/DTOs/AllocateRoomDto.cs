namespace CampusLifeOS.Application.Features.Hostel.DTOs;

public record AllocateRoomDto(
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
    bool FeePaid
);
