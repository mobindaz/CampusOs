using System;
using CampusLifeOS.Domain.Enumerations;

namespace CampusLifeOS.Application.Features.Events.DTOs;

public record CreateEventDto(
    string Title,
    string Description,
    EventType EventType,
    string Venue,
    bool IsOnline,
    string? OnlineMeetingUrl,
    DateTime StartDateTime,
    DateTime EndDateTime,
    int MaxCapacity,
    string OrganizerName,
    string OrganizerEmail,
    string? OrganizerPhone,
    string? CoverImageUrl,
    decimal EntryFee,
    string? Tags,
    Guid? DepartmentId,
    string? DepartmentName
);
