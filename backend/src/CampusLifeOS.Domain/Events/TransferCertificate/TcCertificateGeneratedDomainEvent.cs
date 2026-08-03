using System;
using CampusLifeOS.Domain.Common;

namespace CampusLifeOS.Domain.Events.TransferCertificate;

public record TcCertificateGeneratedDomainEvent(Guid ApplicationId, string CertificateNumber, string StudentName) : IDomainEvent;
