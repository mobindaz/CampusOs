using System;
using CampusLifeOS.Domain.Common;

namespace CampusLifeOS.Domain.Events.Transport;

public record BusRouteCreatedDomainEvent(Guid RouteId, string RouteNumber, string RouteName) : IDomainEvent;
