namespace CampusLifeOS.Domain.Models;

using System.Collections.Generic;

public record RevenueAnalyticsModel(
    decimal TotalRevenueCollected,
    decimal TotalPendingDues,
    List<MonthlyRevenueModel> MonthlyTrends,
    Dictionary<string, decimal> RevenueByFeeType
);
