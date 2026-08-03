using System;
using CampusLifeOS.Domain.Common;
using CampusLifeOS.Domain.Enumerations;

namespace CampusLifeOS.Domain.Events.TC;

public record TCDueMarkedDomainEvent(Guid TCApplicationId, ClearanceStageType StageType, string Description, decimal Amount) : IDomainEvent;
