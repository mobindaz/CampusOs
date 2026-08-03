using CampusLifeOS.Domain.Enumerations;
using System;

namespace CampusLifeOS.Application.Features.Placement.DTOs;

public record UpdatePlacementDriveDto(string Title, string JobRole, decimal CTC, string WorkLocation, decimal MinimumCGPA, string EligibleDepartments, DateOnly DriveDate, DateTime ApplicationDeadline, string JobDescription, PlacementDriveStatus Status);
