using System;
using CampusLifeOS.Domain.Common;

namespace CampusLifeOS.Domain.Events.Students;

public record StudentCreatedDomainEvent(
    Guid StudentId,
    string EnrollmentNumber,
    string FullName,
    string Email) : IDomainEvent;
