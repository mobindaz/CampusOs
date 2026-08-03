using System;
using CampusLifeOS.Domain.Enumerations;

namespace CampusLifeOS.Application.Features.Teachers.DTOs;

public record UpdateTeacherDto(
    string FirstName,
    string LastName,
    string? MiddleName,
    string Email,
    string PhoneNumber,
    string? AlternatePhone,
    DateOnly DateOfBirth,
    Gender Gender,
    BloodGroup BloodGroup,
    string? AadhaarNumber,
    string? PanNumber,
    Qualification Qualification,
    string Specialization,
    int ExperienceYears,
    decimal Salary,
    string? OfficeRoomNumber,
    string? BiometricId,
    string CurrentAddressLine1,
    string? CurrentAddressLine2,
    string CurrentCity,
    string CurrentState,
    string CurrentPincode,
    string CurrentCountry,
    string PermanentAddressLine1,
    string? PermanentAddressLine2,
    string PermanentCity,
    string PermanentState,
    string PermanentPincode,
    string PermanentCountry,
    bool IsSameAsPermanent,
    string EmergencyContactName,
    string EmergencyContactPhone,
    string EmergencyContactRelation
);
