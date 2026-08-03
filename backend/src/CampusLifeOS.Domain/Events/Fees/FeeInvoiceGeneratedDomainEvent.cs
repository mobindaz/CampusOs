using System;
using CampusLifeOS.Domain.Common;

namespace CampusLifeOS.Domain.Events.Fees;

public record FeeInvoiceGeneratedDomainEvent(Guid InvoiceId, string InvoiceNumber, Guid StudentId, decimal NetAmount) : IDomainEvent;
