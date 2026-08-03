using System;
using CampusLifeOS.Domain.Enumerations;

namespace CampusLifeOS.Application.Features.Fees.DTOs;

public record FeeExportDto(
    string InvoiceNumber,
    string StudentEnrollmentNumber,
    string StudentName,
    FeeType FeeType,
    string AcademicYear,
    int Semester,
    decimal NetAmount,
    decimal PaidAmount,
    decimal DueAmount,
    DateOnly DueDate,
    PaymentStatus Status
);
