using System;
using CampusLifeOS.Domain.Common;
using CampusLifeOS.Domain.Enumerations;

namespace CampusLifeOS.Domain.Events.Attendance;

/// <summary>
/// Event triggered when an attendance record is marked or updated.
/// </summary>
public record AttendanceMarkedDomainEvent(
    Guid StudentId, 
    Guid CourseId, 
    DateOnly Date, 
    AttendanceStatus Status) : IDomainEvent;
