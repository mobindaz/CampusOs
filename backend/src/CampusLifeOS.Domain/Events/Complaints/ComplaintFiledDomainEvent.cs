using System;
using CampusLifeOS.Domain.Common;
using CampusLifeOS.Domain.Enumerations;

namespace CampusLifeOS.Domain.Events.Complaints;

public record ComplaintFiledDomainEvent(
    Guid ComplaintId, 
    string TicketNumber, 
    string Title, 
    ComplaintCategory Category) : IDomainEvent;
