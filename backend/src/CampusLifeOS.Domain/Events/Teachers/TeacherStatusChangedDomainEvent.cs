using System;
using CampusLifeOS.Domain.Common;
using CampusLifeOS.Domain.Enumerations;

namespace CampusLifeOS.Domain.Events.Teachers;

public record TeacherStatusChangedDomainEvent(Guid TeacherId, TeacherStatus OldStatus, TeacherStatus NewStatus) : IDomainEvent;
