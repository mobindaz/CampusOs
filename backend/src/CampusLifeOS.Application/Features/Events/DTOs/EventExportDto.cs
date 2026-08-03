using System;
using CampusLifeOS.Domain.Enumerations;

namespace CampusLifeOS.Application.Features.Events.DTOs;

public record EventExportDto(
    string EventCode,
    string Title,
    EventType EventType,
    EventStatus Status,
    string Venue,
    DateTime StartDateTime,
    DateTime EndDateTime,
    int MaxCapacity,
    int CurrentRegistrations,
    string OrganizerName,
    decimal EntryFee
);
