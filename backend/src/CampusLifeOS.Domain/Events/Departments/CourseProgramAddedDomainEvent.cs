using System;
using CampusLifeOS.Domain.Common;

namespace CampusLifeOS.Domain.Events.Departments;

public record CourseProgramAddedDomainEvent(Guid ProgramId, string ProgramCode, string ProgramName) : IDomainEvent;
