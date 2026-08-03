using System;

namespace CampusLifeOS.Application.Features.Placement.DTOs;

public record ApplyForDriveDto(Guid PlacementDriveId, Guid StudentId, string StudentEnrollmentNumber, string StudentName, string StudentEmail, string StudentDepartment, decimal StudentCGPA, string ResumeUrl);
