using System;
using System.Collections.Generic;
using CampusLifeOS.Domain.Enumerations;
using CampusLifeOS.Domain.Events.Events;

namespace CampusLifeOS.Domain.Entities.Events;

public class CampusEvent : AuditableEntity
{
    public string EventCode { get; private set; }
    public string Title { get; private set; }
    public string Description { get; private set; }
    public EventType EventType { get; private set; }
    public EventStatus Status { get; private set; }
    public Guid? DepartmentId { get; private set; }
    public string? DepartmentName { get; private set; }
    public string Venue { get; private set; }
    public bool IsOnline { get; private set; }
    public string? OnlineMeetingUrl { get; private set; }
    public DateTime StartDateTime { get; private set; }
    public DateTime EndDateTime { get; private set; }
    public int MaxCapacity { get; private set; }
    public int CurrentRegistrations { get; private set; }
    public string OrganizerName { get; private set; }
    public string OrganizerEmail { get; private set; }
    public string? OrganizerPhone { get; private set; }
    public string? CoverImageUrl { get; private set; }
    public decimal EntryFee { get; private set; }
    public string? Tags { get; private set; }

    private readonly List<EventRegistration> _registrations = [];
    public IReadOnlyCollection<EventRegistration> Registrations => _registrations.AsReadOnly();

    public bool IsRegistrationOpen => Status == EventStatus.Published && CurrentRegistrations < MaxCapacity && StartDateTime > DateTime.UtcNow;

    private CampusEvent() { }

    public static CampusEvent Create(string title, string description, EventType eventType, string venue, bool isOnline, DateTime startDateTime, DateTime endDateTime, int maxCapacity, string organizerName, string organizerEmail, Guid? departmentId = null, string? departmentName = null, decimal entryFee = 0)
    {
        var e = new CampusEvent
        {
            Id = Guid.NewGuid(),
            Title = title,
            Description = description,
            EventType = eventType,
            Venue = venue,
            IsOnline = isOnline,
            StartDateTime = startDateTime,
            EndDateTime = endDateTime,
            MaxCapacity = maxCapacity,
            OrganizerName = organizerName,
            OrganizerEmail = organizerEmail,
            DepartmentId = departmentId,
            DepartmentName = departmentName,
            EntryFee = entryFee,
            Status = EventStatus.Draft,
            CurrentRegistrations = 0
        };
        e.DomainEvents.Add(new EventCreatedDomainEvent(e.Id, "", title));
        return e;
    }

    public void SetEventCode(string code)
    {
        EventCode = code;
        // Also update the domain event if necessary, though simpler to assume it's set just after creation.
    }

    public void Update(string title, string description, EventType eventType, string venue, bool isOnline, string? onlineMeetingUrl, DateTime startDateTime, DateTime endDateTime, int maxCapacity, string organizerName, string organizerEmail, string? organizerPhone, string? coverImageUrl, decimal entryFee, string? tags, Guid? departmentId, string? departmentName)
    {
        Title = title;
        Description = description;
        EventType = eventType;
        Venue = venue;
        IsOnline = isOnline;
        OnlineMeetingUrl = onlineMeetingUrl;
        StartDateTime = startDateTime;
        EndDateTime = endDateTime;
        MaxCapacity = maxCapacity;
        OrganizerName = organizerName;
        OrganizerEmail = organizerEmail;
        OrganizerPhone = organizerPhone;
        CoverImageUrl = coverImageUrl;
        EntryFee = entryFee;
        Tags = tags;
        DepartmentId = departmentId;
        DepartmentName = departmentName;
    }

    public void Publish()
    {
        if (Status != EventStatus.Draft && Status != EventStatus.Postponed) return;
        Status = EventStatus.Published;
        DomainEvents.Add(new EventPublishedDomainEvent(Id, Title, StartDateTime));
    }

    public void Cancel()
    {
        Status = EventStatus.Cancelled;
    }

    public void Complete()
    {
        Status = EventStatus.Completed;
    }

    public void Postpone()
    {
        Status = EventStatus.Postponed;
    }

    public void IncrementRegistrations()
    {
        CurrentRegistrations++;
    }

    public void DecrementRegistrations()
    {
        CurrentRegistrations--;
        if (CurrentRegistrations < 0) CurrentRegistrations = 0;
    }
}
