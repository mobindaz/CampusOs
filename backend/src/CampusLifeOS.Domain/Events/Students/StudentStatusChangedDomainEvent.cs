using System;
using CampusLifeOS.Domain.Common;
using CampusLifeOS.Domain.Enumerations;

namespace CampusLifeOS.Domain.Events.Students;

public record StudentStatusChangedDomainEvent(
    Guid StudentId,
    StudentStatus OldStatus,
    StudentStatus NewStatus) : IDomainEvent;
