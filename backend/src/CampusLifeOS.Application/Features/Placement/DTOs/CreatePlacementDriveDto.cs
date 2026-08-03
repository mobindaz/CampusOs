using System;

namespace CampusLifeOS.Application.Features.Placement.DTOs;

public record CreatePlacementDriveDto(Guid CompanyId, string CompanyName, string Title, string JobRole, decimal CTC, string WorkLocation, decimal MinimumCGPA, string EligibleDepartments, DateOnly DriveDate, DateTime ApplicationDeadline, string JobDescription);
