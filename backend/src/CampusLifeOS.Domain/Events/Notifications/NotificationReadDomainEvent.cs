using System;
using CampusLifeOS.Domain.Common;

namespace CampusLifeOS.Domain.Events.Notifications;

public record NotificationReadDomainEvent(Guid NotificationId, Guid UserId) : IDomainEvent;
