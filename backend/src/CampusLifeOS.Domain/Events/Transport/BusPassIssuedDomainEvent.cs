using System;
using CampusLifeOS.Domain.Common;

namespace CampusLifeOS.Domain.Events.Transport;

public record BusPassIssuedDomainEvent(Guid PassId, string PassNumber, string StudentName, string RouteName) : IDomainEvent;
