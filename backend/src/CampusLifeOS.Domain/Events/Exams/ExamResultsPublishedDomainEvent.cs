using System;
using CampusLifeOS.Domain.Common;

namespace CampusLifeOS.Domain.Events.Exams;

public record ExamResultsPublishedDomainEvent(Guid ExamId, string Title, int TotalStudents) : IDomainEvent;
