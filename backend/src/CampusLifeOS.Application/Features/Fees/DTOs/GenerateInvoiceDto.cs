using System;
using CampusLifeOS.Domain.Enumerations;

namespace CampusLifeOS.Application.Features.Fees.DTOs;

public record GenerateInvoiceDto(
    Guid StudentId,
    string StudentEnrollmentNumber,
    string StudentName,
    Guid? FeeStructureId,
    FeeType FeeType,
    string AcademicYear,
    int Semester,
    decimal TotalAmount,
    decimal DiscountAmount,
    DateOnly DueDate
);
