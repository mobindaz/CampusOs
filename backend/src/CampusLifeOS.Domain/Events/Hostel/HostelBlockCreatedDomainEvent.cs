namespace CampusLifeOS.Domain.Events.Hostel;

public record HostelBlockCreatedDomainEvent(Guid BlockId, string BlockName) : IDomainEvent;
