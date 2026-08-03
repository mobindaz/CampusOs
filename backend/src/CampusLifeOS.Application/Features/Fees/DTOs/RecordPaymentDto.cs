using System;
using CampusLifeOS.Domain.Enumerations;

namespace CampusLifeOS.Application.Features.Fees.DTOs;

public record RecordPaymentDto(
    Guid FeeInvoiceId,
    decimal AmountPaid,
    DateTime PaymentDate,
    PaymentMethod PaymentMethod,
    string? TransactionReference,
    string? PaidByName,
    string? Remarks
);
