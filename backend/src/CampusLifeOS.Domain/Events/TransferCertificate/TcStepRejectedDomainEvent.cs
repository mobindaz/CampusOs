using System;
using CampusLifeOS.Domain.Common;

namespace CampusLifeOS.Domain.Events.TransferCertificate;

public record TcStepRejectedDomainEvent(Guid ApplicationId, string StepName, string RejectedByName, string Reason) : IDomainEvent;
