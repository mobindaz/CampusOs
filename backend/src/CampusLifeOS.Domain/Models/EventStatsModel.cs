namespace CampusLifeOS.Domain.Models;

public record EventStatsModel(
    int TotalEvents,
    int UpcomingEvents,
    int OngoingEvents,
    int CompletedEvents,
    int TotalRegistrations,
    decimal AverageAttendanceRate
);
