using System;
using CampusLifeOS.Domain.Enumerations;

namespace CampusLifeOS.Application.Features.Transport.DTOs;

public record BusPassDto(
    Guid Id,
    string PassNumber,
    Guid StudentId,
    string StudentEnrollmentNumber,
    string StudentName,
    string StudentEmail,
    string StudentDepartment,
    Guid BusRouteId,
    string RouteName,
    string StopName,
    DateOnly ValidFrom,
    DateOnly ValidTo,
    decimal AmountPaid,
    string FeeStatus,
    PassStatus Status,
    string StatusLabel,
    int? SeatNumber,
    DateTime CreatedAt);
