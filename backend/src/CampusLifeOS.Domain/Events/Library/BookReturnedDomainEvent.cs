using System;
using CampusLifeOS.Domain.Common;

namespace CampusLifeOS.Domain.Events.Library;

public record BookReturnedDomainEvent(Guid BookIssueId, Guid BookId, Guid BorrowerId, decimal FineAmount) : IDomainEvent;
