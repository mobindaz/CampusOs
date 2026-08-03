using System;
using CampusLifeOS.Domain.Common;
using CampusLifeOS.Domain.Enumerations;

namespace CampusLifeOS.Domain.Events.Notifications;

public record NotificationCreatedDomainEvent(Guid NotificationId, string Title, NotificationTargetType TargetType) : IDomainEvent;
