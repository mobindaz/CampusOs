using System;
using CampusLifeOS.Domain.Enumerations;

namespace CampusLifeOS.Application.Features.Events.DTOs;

public record CampusEventDto(
    Guid Id,
    string EventCode,
    string Title,
    string Description,
    EventType EventType,
    string EventTypeLabel,
    EventStatus Status,
    string StatusLabel,
    Guid? DepartmentId,
    string? DepartmentName,
    string Venue,
    bool IsOnline,
    string? OnlineMeetingUrl,
    DateTime StartDateTime,
    DateTime EndDateTime,
    int MaxCapacity,
    int CurrentRegistrations,
    string OrganizerName,
    string OrganizerEmail,
    string? OrganizerPhone,
    string? CoverImageUrl,
    decimal EntryFee,
    string? Tags,
    bool IsRegistrationOpen,
    int RegistrationCount,
    DateTime CreatedAt
);
