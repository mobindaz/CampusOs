using System;
using System.Collections.Generic;
using CampusLifeOS.Domain.Enumerations;

namespace CampusLifeOS.Application.Features.Students.DTOs;

public record StudentDetailDto : StudentListItemDto
{
    public string? MiddleName { get; init; }
    public DateOnly DateOfBirth { get; init; }
    public BloodGroup BloodGroup { get; init; }
    public string? AadhaarNumber { get; init; }
    public string? PanNumber { get; init; }
    public string Nationality { get; init; } = string.Empty;
    public string? Religion { get; init; }
    public string? MotherTongue { get; init; }
    public string? AlternatePhone { get; init; }

    // Address
    public string CurrentAddressLine1 { get; init; } = string.Empty;
    public string? CurrentAddressLine2 { get; init; }
    public string CurrentCity { get; init; } = string.Empty;
    public string CurrentState { get; init; } = string.Empty;
    public string CurrentPincode { get; init; } = string.Empty;
    public string CurrentCountry { get; init; } = string.Empty;
    public bool IsSameAsPermanent { get; init; }
    public string PermanentAddressLine1 { get; init; } = string.Empty;
    public string? PermanentAddressLine2 { get; init; }
    public string PermanentCity { get; init; } = string.Empty;
    public string PermanentState { get; init; } = string.Empty;
    public string PermanentPincode { get; init; } = string.Empty;
    public string PermanentCountry { get; init; } = string.Empty;

    // Guardian
    public string FatherName { get; init; } = string.Empty;
    public string? FatherPhone { get; init; }
    public string? FatherOccupation { get; init; }
    public string MotherName { get; init; } = string.Empty;
    public string? MotherPhone { get; init; }
    public string? MotherOccupation { get; init; }
    public string? LocalGuardianName { get; init; }
    public string? LocalGuardianPhone { get; init; }
    public string? LocalGuardianRelation { get; init; }

    // Flags
    public bool IsScholarshipHolder { get; init; }

    // Documents
    public IReadOnlyList<StudentDocumentDto> Documents { get; init; } = Array.Empty<StudentDocumentDto>();
}
