using System;
using CampusLifeOS.Domain.Enumerations;

namespace CampusLifeOS.Application.Features.Events.DTOs;

public record EventRegistrationDto(
    Guid Id,
    Guid EventId,
    Guid StudentId,
    string StudentName,
    string StudentEnrollmentNumber,
    string StudentEmail,
    string StudentDepartment,
    RegistrationStatus Status,
    string StatusLabel,
    DateTime RegisteredAt,
    DateTime? AttendedAt,
    DateTime? CancelledAt,
    string? CancellationReason
);
