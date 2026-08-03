using CampusLifeOS.Domain.Common;
using System;
namespace CampusLifeOS.Domain.Events.Placement;
public record StudentSelectedInDriveDomainEvent(Guid ApplicationId, Guid StudentId, string CompanyName, decimal CTC) : IDomainEvent;
