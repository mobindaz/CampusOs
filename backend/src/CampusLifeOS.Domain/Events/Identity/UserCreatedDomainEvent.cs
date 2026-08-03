using System;
using CampusLifeOS.Domain.Common;

namespace CampusLifeOS.Domain.Events.Identity
{
    public record UserCreatedDomainEvent(Guid UserId, string Email, string FullName) : IDomainEvent;
}
