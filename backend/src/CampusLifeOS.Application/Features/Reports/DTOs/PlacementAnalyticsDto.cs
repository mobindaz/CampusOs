namespace CampusLifeOS.Application.Features.Reports.DTOs;

using System.Collections.Generic;
using CampusLifeOS.Domain.Models;

public record PlacementAnalyticsDto(
    int TotalEligibleStudents,
    int PlacedStudentsCount,
    double PlacementRatePercentage,
    decimal HighestCtcLpa,
    decimal AverageCtcLpa,
    List<TopRecruiterModel> TopRecruiters
);
