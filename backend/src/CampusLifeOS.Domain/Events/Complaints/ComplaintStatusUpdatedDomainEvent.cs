using System;
using CampusLifeOS.Domain.Common;
using CampusLifeOS.Domain.Enumerations;

namespace CampusLifeOS.Domain.Events.Complaints;

public record ComplaintStatusUpdatedDomainEvent(
    Guid ComplaintId, 
    string TicketNumber, 
    ComplaintStatus OldStatus, 
    ComplaintStatus NewStatus) : IDomainEvent;
