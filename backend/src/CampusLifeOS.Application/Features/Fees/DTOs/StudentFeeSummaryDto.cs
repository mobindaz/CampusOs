using System;
using System.Collections.Generic;

namespace CampusLifeOS.Application.Features.Fees.DTOs;

public record StudentFeeSummaryDto(
    Guid StudentId,
    string StudentEnrollmentNumber,
    string StudentName,
    decimal TotalBilled,
    decimal TotalPaid,
    decimal TotalPending,
    IReadOnlyList<FeeInvoiceDto> Invoices
);
