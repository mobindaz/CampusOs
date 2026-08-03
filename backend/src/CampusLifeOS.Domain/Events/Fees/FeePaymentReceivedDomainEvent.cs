using System;
using CampusLifeOS.Domain.Common;

namespace CampusLifeOS.Domain.Events.Fees;

public record FeePaymentReceivedDomainEvent(Guid PaymentId, string ReceiptNumber, Guid InvoiceId, decimal AmountPaid) : IDomainEvent;
