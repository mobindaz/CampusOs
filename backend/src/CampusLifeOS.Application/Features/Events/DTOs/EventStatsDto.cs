namespace CampusLifeOS.Application.Features.Events.DTOs;

public record EventStatsDto(
    int TotalEvents,
    int UpcomingEvents,
    int OngoingEvents,
    int CompletedEvents,
    int TotalRegistrations,
    decimal AverageAttendanceRate
);
