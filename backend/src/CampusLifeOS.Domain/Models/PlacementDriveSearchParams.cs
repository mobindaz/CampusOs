using CampusLifeOS.Domain.Enumerations;
using System;

namespace CampusLifeOS.Domain.Models;

public record PlacementDriveSearchParams(string? SearchTerm = null, Guid? CompanyId = null, PlacementDriveStatus? Status = null, decimal? MinCTC = null, decimal? MinCGPA = null, DateOnly? DriveDateFrom = null, DateOnly? DriveDateTo = null, int PageNumber = 1, int PageSize = 20, string SortBy = "DriveDate", bool SortDescending = true);
