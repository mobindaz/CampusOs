using System.Collections.Generic;

namespace CampusLifeOS.Application.Features.Fees.DTOs;

public record FeeStatsDto(
    decimal TotalBilledAmount,
    decimal TotalCollectedAmount,
    decimal TotalPendingAmount,
    decimal TotalOverdueAmount,
    Dictionary<string, decimal> PaymentMethodBreakdown,
    Dictionary<string, decimal> FeeTypeBreakdown
);
