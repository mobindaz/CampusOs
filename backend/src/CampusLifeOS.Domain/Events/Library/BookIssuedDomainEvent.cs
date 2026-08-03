using System;
using CampusLifeOS.Domain.Common;

namespace CampusLifeOS.Domain.Events.Library;

public record BookIssuedDomainEvent(Guid BookIssueId, Guid BookId, Guid BorrowerId, DateTime DueDate) : IDomainEvent;
