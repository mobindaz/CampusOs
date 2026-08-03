using System;

namespace CampusLifeOS.Application.Features.Events.DTOs;

public record RegisterForEventDto(
    Guid EventId,
    Guid StudentId,
    string StudentName,
    string StudentEnrollmentNumber,
    string StudentEmail,
    string StudentDepartment
);
