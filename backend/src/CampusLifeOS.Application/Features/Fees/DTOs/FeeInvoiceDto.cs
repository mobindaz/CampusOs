using System;
using System.Collections.Generic;
using CampusLifeOS.Domain.Enumerations;

namespace CampusLifeOS.Application.Features.Fees.DTOs;

public record FeeInvoiceDto(
    Guid Id,
    string InvoiceNumber,
    Guid StudentId,
    string StudentEnrollmentNumber,
    string StudentName,
    Guid? FeeStructureId,
    FeeType FeeType,
    string FeeTypeLabel,
    string AcademicYear,
    int Semester,
    decimal TotalAmount,
    decimal DiscountAmount,
    decimal NetAmount,
    decimal PaidAmount,
    decimal DueAmount,
    DateOnly DueDate,
    PaymentStatus Status,
    string StatusLabel,
    DateTimeOffset CreatedAt,
    IReadOnlyList<FeePaymentDto> Payments
);
