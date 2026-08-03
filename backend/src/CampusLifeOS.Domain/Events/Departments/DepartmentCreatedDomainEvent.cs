using System;
using CampusLifeOS.Domain.Common;

namespace CampusLifeOS.Domain.Events.Departments;

public record DepartmentCreatedDomainEvent(Guid DepartmentId, string Code, string Name) : IDomainEvent;
