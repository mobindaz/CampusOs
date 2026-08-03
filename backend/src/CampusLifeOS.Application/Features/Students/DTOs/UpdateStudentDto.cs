using System;
using CampusLifeOS.Domain.Enumerations;

namespace CampusLifeOS.Application.Features.Students.DTOs;

public record UpdateStudentDto
{
    public string? FirstName { get; init; }
    public string? LastName { get; init; }
    public string? MiddleName { get; init; }
    public string? Email { get; init; }
    public string? PhoneNumber { get; init; }
    public string? AlternatePhone { get; init; }
    public DateOnly? DateOfBirth { get; init; }
    public Gender? Gender { get; init; }
    public BloodGroup? BloodGroup { get; init; }
    public Category? Category { get; init; }
    public string? Nationality { get; init; }
    public string? Religion { get; init; }
    public string? MotherTongue { get; init; }
    public string? AadhaarNumber { get; init; }
    public string? PanNumber { get; init; }
    public Guid? DepartmentId { get; init; }
    public string? ProgramName { get; init; }
    public DateOnly? AdmissionDate { get; init; }
    public AdmissionType? AdmissionType { get; init; }
    public int? Semester { get; init; }
    public string? AcademicYear { get; init; }
    public string? Section { get; init; }
    public string? RollNumber { get; init; }
    public string? CurrentAddressLine1 { get; init; }
    public string? CurrentAddressLine2 { get; init; }
    public string? CurrentCity { get; init; }
    public string? CurrentState { get; init; }
    public string? CurrentPincode { get; init; }
    public string? CurrentCountry { get; init; }
    public bool? IsSameAsPermanent { get; init; }
    public string? PermanentAddressLine1 { get; init; }
    public string? PermanentAddressLine2 { get; init; }
    public string? PermanentCity { get; init; }
    public string? PermanentState { get; init; }
    public string? PermanentPincode { get; init; }
    public string? PermanentCountry { get; init; }
    public string? FatherName { get; init; }
    public string? FatherPhone { get; init; }
    public string? FatherOccupation { get; init; }
    public string? MotherName { get; init; }
    public string? MotherPhone { get; init; }
    public string? MotherOccupation { get; init; }
    public string? LocalGuardianName { get; init; }
    public string? LocalGuardianPhone { get; init; }
    public string? LocalGuardianRelation { get; init; }
    public bool? IsHostelResident { get; init; }
    public bool? IsTransportUser { get; init; }
    public bool? IsScholarshipHolder { get; init; }
}
