using System;
using CampusLifeOS.Domain.Common;

namespace CampusLifeOS.Domain.Events.TransferCertificate;

public record TcStepApprovedDomainEvent(Guid ApplicationId, string StepName, string ApproverName) : IDomainEvent;
