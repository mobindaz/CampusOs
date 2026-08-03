namespace CampusLifeOS.Domain.Events.Hostel;

public record RoomAllocatedDomainEvent(Guid AllocationId, Guid StudentId, string StudentName, string RoomNumber) : IDomainEvent;
