using System;
using CampusLifeOS.Domain.Common;

namespace CampusLifeOS.Domain.Events.Teachers;

public record TeacherCreatedDomainEvent(Guid TeacherId, string EmployeeCode, string FullName, string Email) : IDomainEvent;
