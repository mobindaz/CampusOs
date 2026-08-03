namespace CampusLifeOS.Application.Features.Reports.DTOs;

using System.Collections.Generic;
using CampusLifeOS.Domain.Models;

public record RevenueAnalyticsDto(
    decimal TotalRevenueCollected,
    decimal TotalPendingDues,
    List<MonthlyRevenueModel> MonthlyTrends,
    Dictionary<string, decimal> RevenueByFeeType
);
