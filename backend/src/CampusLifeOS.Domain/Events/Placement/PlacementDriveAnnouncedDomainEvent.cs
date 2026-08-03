using CampusLifeOS.Domain.Common;
using System;
namespace CampusLifeOS.Domain.Events.Placement;
public record PlacementDriveAnnouncedDomainEvent(Guid DriveId, string Title, string CompanyName, decimal CTC) : IDomainEvent;
