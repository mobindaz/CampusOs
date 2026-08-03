using System;
using CampusLifeOS.Domain.Enumerations;

namespace CampusLifeOS.Application.Features.Teachers.DTOs;

public record TeacherListItemDto(
    Guid Id,
    string EmployeeCode,
    string FullName,
    string Email,
    string PhoneNumber,
    string? ProfilePhotoUrl,
    Qualification Qualification,
    string Specialization,
    int ExperienceYears,
    Designation Designation,
    EmploymentType EmploymentType,
    TeacherStatus Status,
    Guid DepartmentId,
    string DepartmentName,
    DateOnly JoiningDate,
    string? OfficeRoomNumber
);
