using System;

namespace CampusLifeOS.Application.Features.Transport.DTOs;

public record IssueBusPassDto(
    Guid StudentId,
    string StudentEnrollmentNumber,
    string StudentName,
    string StudentEmail,
    string StudentDepartment,
    Guid BusRouteId,
    string StopName,
    DateOnly ValidFrom,
    DateOnly ValidTo,
    decimal AmountPaid,
    int? SeatNumber);
