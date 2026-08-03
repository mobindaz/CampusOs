using System;

namespace CampusLifeOS.Application.Features.Placement.DTOs;

public record PlacementExportDto(string Title, string CompanyName, string JobRole, decimal CTC, decimal MinimumCGPA, string EligibleDepartments, DateOnly DriveDate, string Status);
