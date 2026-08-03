using System;
using CampusLifeOS.Domain.Common;

namespace CampusLifeOS.Domain.Events.Exams;

public record ExamScheduledDomainEvent(Guid ExamId, string Title, string CourseCode, DateOnly ExamDate) : IDomainEvent;
