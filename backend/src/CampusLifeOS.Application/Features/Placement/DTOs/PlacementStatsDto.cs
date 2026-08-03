using System.Collections.Generic;

namespace CampusLifeOS.Application.Features.Placement.DTOs;

public record PlacementStatsDto(int TotalDrives, int TotalApplications, int TotalPlacedStudents, decimal HighestPackageLPA, decimal AveragePackageLPA, int CompanyCount, Dictionary<string, double> DepartmentPlacementRates);
