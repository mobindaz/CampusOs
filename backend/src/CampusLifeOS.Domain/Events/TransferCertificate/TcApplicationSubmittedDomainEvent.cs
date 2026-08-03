using System;
using CampusLifeOS.Domain.Common;

namespace CampusLifeOS.Domain.Events.TransferCertificate;

public record TcApplicationSubmittedDomainEvent(Guid ApplicationId, string ApplicationNumber, string StudentName) : IDomainEvent;
