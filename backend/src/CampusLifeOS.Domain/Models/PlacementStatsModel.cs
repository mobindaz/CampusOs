using System.Collections.Generic;

namespace CampusLifeOS.Domain.Models;

public record PlacementStatsModel(int TotalDrives, int TotalApplications, int TotalPlacedStudents, decimal HighestPackageLPA, decimal AveragePackageLPA, int CompanyCount, Dictionary<string, double> DepartmentPlacementRates);
