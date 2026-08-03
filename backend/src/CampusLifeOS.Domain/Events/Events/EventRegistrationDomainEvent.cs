using System;

namespace CampusLifeOS.Domain.Events.Events;

public record EventRegistrationDomainEvent(Guid EventId, Guid StudentId, string StudentName) : IDomainEvent;
