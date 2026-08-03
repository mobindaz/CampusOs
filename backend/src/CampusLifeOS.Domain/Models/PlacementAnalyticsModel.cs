namespace CampusLifeOS.Domain.Models;

using System.Collections.Generic;

public record PlacementAnalyticsModel(
    int TotalEligibleStudents,
    int PlacedStudentsCount,
    double PlacementRatePercentage,
    decimal HighestCtcLpa,
    decimal AverageCtcLpa,
    List<TopRecruiterModel> TopRecruiters
);
