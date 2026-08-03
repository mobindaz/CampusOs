using System;
using CampusLifeOS.Domain.Common;

namespace CampusLifeOS.Domain.Events.Attendance;

/// <summary>
/// Event triggered when a student's attendance falls below the acceptable threshold.
/// </summary>
public record AttendanceShortageDetectedDomainEvent(
    Guid StudentId, 
    Guid CourseId, 
    double AttendancePercentage) : IDomainEvent;
