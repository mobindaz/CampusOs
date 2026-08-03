namespace CampusLifeOS.Application.Features.Hostel.DTOs;

public record HostelExportDto(
    string AllocationNumber,
    string StudentName,
    string StudentEnrollmentNumber,
    string BlockName,
    string RoomNumber,
    int BedNumber,
    DateOnly AllocatedFrom,
    DateOnly AllocatedTo,
    decimal MonthlyRent,
    string Status
);
