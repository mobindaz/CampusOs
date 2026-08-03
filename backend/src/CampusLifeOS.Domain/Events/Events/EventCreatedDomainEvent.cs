using System;

namespace CampusLifeOS.Domain.Events.Events;

public record EventCreatedDomainEvent(Guid EventId, string EventCode, string Title) : IDomainEvent;
