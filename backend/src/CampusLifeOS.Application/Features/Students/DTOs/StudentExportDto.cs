using System;

namespace CampusLifeOS.Application.Features.Students.DTOs;

public record StudentExportDto
{
    public string EnrollmentNumber { get; init; } = string.Empty;
    public string FullName { get; init; } = string.Empty;
    public string Email { get; init; } = string.Empty;
    public string PhoneNumber { get; init; } = string.Empty;
    public string Gender { get; init; } = string.Empty;
    public string BloodGroup { get; init; } = string.Empty;
    public string DateOfBirth { get; init; } = string.Empty;
    public string Category { get; init; } = string.Empty;
    public string Department { get; init; } = string.Empty;
    public string Program { get; init; } = string.Empty;
    public int Semester { get; init; }
    public string AcademicYear { get; init; } = string.Empty;
    public string? Section { get; init; }
    public string? RollNumber { get; init; }
    public string AdmissionDate { get; init; } = string.Empty;
    public string AdmissionType { get; init; } = string.Empty;
    public string Status { get; init; } = string.Empty;
    public string FatherName { get; init; } = string.Empty;
    public string MotherName { get; init; } = string.Empty;
    public string CurrentCity { get; init; } = string.Empty;
    public string CurrentState { get; init; } = string.Empty;
    public string IsHostelResident { get; init; } = string.Empty;
    public string IsTransportUser { get; init; } = string.Empty;
    public string IsScholarshipHolder { get; init; } = string.Empty;
}
