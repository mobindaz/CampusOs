using System;
using CampusLifeOS.Domain.Enumerations;

namespace CampusLifeOS.Application.Features.Teachers.DTOs;

public record TeacherExportDto(
    string EmployeeCode,
    string FullName,
    string Email,
    string Phone,
    Designation Designation,
    Qualification Qualification,
    string Specialization,
    int ExperienceYears,
    string Department,
    EmploymentType EmploymentType,
    TeacherStatus Status,
    DateOnly JoiningDate,
    string? OfficeRoomNumber,
    string EmergencyContact
);
