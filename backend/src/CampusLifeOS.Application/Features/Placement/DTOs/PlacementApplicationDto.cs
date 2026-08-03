using CampusLifeOS.Domain.Enumerations;
using System;

namespace CampusLifeOS.Application.Features.Placement.DTOs;

public record PlacementApplicationDto(Guid Id, Guid PlacementDriveId, string DriveTitle, string CompanyName, Guid StudentId, string StudentEnrollmentNumber, string StudentName, string StudentEmail, string StudentDepartment, decimal StudentCGPA, string ResumeUrl, DateTime ApplicationDate, ApplicationStatus Status, string StatusLabel, decimal? SelectedCTC, string? Remarks);
