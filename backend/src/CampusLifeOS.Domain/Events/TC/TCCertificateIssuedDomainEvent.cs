using System;
using CampusLifeOS.Domain.Common;

namespace CampusLifeOS.Domain.Events.TC;

public record TCCertificateIssuedDomainEvent(Guid TCApplicationId, string CertificateNumber, string StudentEmail) : IDomainEvent;
