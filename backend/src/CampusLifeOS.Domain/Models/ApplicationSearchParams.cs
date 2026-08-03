using CampusLifeOS.Domain.Enumerations;
using System;

namespace CampusLifeOS.Domain.Models;

public record ApplicationSearchParams(string? SearchTerm = null, Guid? PlacementDriveId = null, Guid? StudentId = null, ApplicationStatus? Status = null, int PageNumber = 1, int PageSize = 20, string SortBy = "ApplicationDate", bool SortDescending = true);
