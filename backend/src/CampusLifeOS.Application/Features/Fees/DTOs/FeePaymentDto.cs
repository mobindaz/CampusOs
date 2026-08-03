using System;
using CampusLifeOS.Domain.Enumerations;

namespace CampusLifeOS.Application.Features.Fees.DTOs;

public record FeePaymentDto(
    Guid Id,
    string ReceiptNumber,
    Guid FeeInvoiceId,
    Guid StudentId,
    string StudentName,
    decimal AmountPaid,
    DateTime PaymentDate,
    PaymentMethod PaymentMethod,
    string PaymentMethodLabel,
    string? TransactionReference,
    string? PaidByName,
    string? Remarks
);
