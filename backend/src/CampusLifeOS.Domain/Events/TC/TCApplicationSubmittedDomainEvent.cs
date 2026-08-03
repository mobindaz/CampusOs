using System;
using CampusLifeOS.Domain.Common;

namespace CampusLifeOS.Domain.Events.TC;

public record TCApplicationSubmittedDomainEvent(Guid TCApplicationId, string CertificateNumber, string StudentName) : IDomainEvent;
