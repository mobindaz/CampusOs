using System;

namespace CampusLifeOS.Domain.Events.Events;

public record EventPublishedDomainEvent(Guid EventId, string Title, DateTime StartDateTime) : IDomainEvent;
