using CampusLifeOS.Domain.Common;
using CampusLifeOS.Domain.Enumerations;
using System;
using System.Collections.Generic;

namespace CampusLifeOS.Domain.Entities.Placement;

public class PlacementDrive : AuditableEntity
{
    public Guid CompanyId { get; private set; }
    public Company Company { get; private set; } = null!;
    public string CompanyName { get; private set; } = string.Empty;
    public string Title { get; private set; } = string.Empty;
    public string JobRole { get; private set; } = string.Empty;
    public decimal CTC { get; private set; }
    public string WorkLocation { get; private set; } = string.Empty;
    public decimal MinimumCGPA { get; private set; }
    public string EligibleDepartments { get; private set; } = string.Empty;
    public DateOnly DriveDate { get; private set; }
    public DateTime ApplicationDeadline { get; private set; }
    public string JobDescription { get; private set; } = string.Empty;
    public PlacementDriveStatus Status { get; private set; }
    
    public ICollection<StudentPlacementApplication> Applications { get; private set; } = new List<StudentPlacementApplication>();

    private PlacementDrive() { }

    public static PlacementDrive Create(Guid companyId, string companyName, string title, string jobRole, decimal ctc, string workLocation, decimal minimumCGPA, string eligibleDepartments, DateOnly driveDate, DateTime applicationDeadline, string jobDescription)
    {
        return new PlacementDrive { Id = Guid.NewGuid(), CompanyId = companyId, CompanyName = companyName, Title = title, JobRole = jobRole, CTC = ctc, WorkLocation = workLocation, MinimumCGPA = minimumCGPA, EligibleDepartments = eligibleDepartments, DriveDate = driveDate, ApplicationDeadline = applicationDeadline, JobDescription = jobDescription, Status = PlacementDriveStatus.Upcoming };
    }

    public void Update(string title, string jobRole, decimal ctc, string workLocation, decimal minimumCGPA, string eligibleDepartments, DateOnly driveDate, DateTime applicationDeadline, string jobDescription)
    {
        Title = title; JobRole = jobRole; CTC = ctc; WorkLocation = workLocation; MinimumCGPA = minimumCGPA; EligibleDepartments = eligibleDepartments; DriveDate = driveDate; ApplicationDeadline = applicationDeadline; JobDescription = jobDescription;
    }

    public void UpdateStatus(PlacementDriveStatus status) { Status = status; }
    public bool IsDeadlinePassed(DateTime now) => now > ApplicationDeadline;
}
