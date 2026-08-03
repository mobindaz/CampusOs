using System;
using CampusLifeOS.Domain.Enumerations;

namespace CampusLifeOS.Domain.Entities.Events;

public class EventRegistration : BaseEntity
{
    public Guid EventId { get; private set; }
    public CampusEvent CampusEvent { get; private set; } = null!;
    public Guid StudentId { get; private set; }
    public string StudentName { get; private set; }
    public string StudentEnrollmentNumber { get; private set; }
    public string StudentEmail { get; private set; }
    public string StudentDepartment { get; private set; }
    public RegistrationStatus Status { get; private set; }
    public DateTime RegisteredAt { get; private set; }
    public DateTime? AttendedAt { get; private set; }
    public DateTime? CancelledAt { get; private set; }
    public string? CancellationReason { get; private set; }

    private EventRegistration() { }

    public static EventRegistration Create(Guid eventId, Guid studentId, string studentName, string studentEnrollmentNumber, string studentEmail, string studentDepartment)
    {
        return new EventRegistration
        {
            Id = Guid.NewGuid(),
            EventId = eventId,
            StudentId = studentId,
            StudentName = studentName,
            StudentEnrollmentNumber = studentEnrollmentNumber,
            StudentEmail = studentEmail,
            StudentDepartment = studentDepartment,
            Status = RegistrationStatus.Registered,
            RegisteredAt = DateTime.UtcNow
        };
    }

    public void MarkAttended()
    {
        Status = RegistrationStatus.Attended;
        AttendedAt = DateTime.UtcNow;
    }

    public void MarkAbsent()
    {
        Status = RegistrationStatus.Absent;
    }

    public void Cancel(string? reason = null)
    {
        Status = RegistrationStatus.Cancelled;
        CancelledAt = DateTime.UtcNow;
        CancellationReason = reason;
    }
}
