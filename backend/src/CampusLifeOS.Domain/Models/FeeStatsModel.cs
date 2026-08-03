using System.Collections.Generic;

namespace CampusLifeOS.Domain.Models;

public record FeeStatsModel(
    decimal TotalBilledAmount,
    decimal TotalCollectedAmount,
    decimal TotalPendingAmount,
    decimal TotalOverdueAmount,
    Dictionary<string, decimal> PaymentMethodBreakdown,
    Dictionary<string, decimal> FeeTypeBreakdown
);
