using CampusLifeOS.Domain.Common;
using CampusLifeOS.Domain.Enumerations;
using System;

namespace CampusLifeOS.Domain.Entities.Placement;

public class StudentPlacementApplication : AuditableEntity
{
    public Guid PlacementDriveId { get; private set; }
    public PlacementDrive PlacementDrive { get; private set; } = null!;
    public string DriveTitle { get; private set; } = string.Empty;
    public string CompanyName { get; private set; } = string.Empty;
    public Guid StudentId { get; private set; }
    public string StudentEnrollmentNumber { get; private set; } = string.Empty;
    public string StudentName { get; private set; } = string.Empty;
    public string StudentEmail { get; private set; } = string.Empty;
    public string StudentDepartment { get; private set; } = string.Empty;
    public decimal StudentCGPA { get; private set; }
    public string ResumeUrl { get; private set; } = string.Empty;
    public DateTime ApplicationDate { get; private set; }
    public ApplicationStatus Status { get; private set; }
    public decimal? SelectedCTC { get; private set; }
    public string? Remarks { get; private set; }
    
    private StudentPlacementApplication() { }
    
    public static StudentPlacementApplication Create(Guid placementDriveId, string driveTitle, string companyName, Guid studentId, string studentEnrollmentNumber, string studentName, string studentEmail, string studentDepartment, decimal studentCGPA, string resumeUrl)
    {
        return new StudentPlacementApplication { Id = Guid.NewGuid(), PlacementDriveId = placementDriveId, DriveTitle = driveTitle, CompanyName = companyName, StudentId = studentId, StudentEnrollmentNumber = studentEnrollmentNumber, StudentName = studentName, StudentEmail = studentEmail, StudentDepartment = studentDepartment, StudentCGPA = studentCGPA, ResumeUrl = resumeUrl, ApplicationDate = DateTime.UtcNow, Status = ApplicationStatus.Applied };
    }
    
    public void UpdateStatus(ApplicationStatus status, decimal? selectedCTC = null, string? remarks = null)
    {
        Status = status; SelectedCTC = selectedCTC; Remarks = remarks;
    }
}
