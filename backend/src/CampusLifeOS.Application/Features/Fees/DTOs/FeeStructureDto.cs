using System;
using CampusLifeOS.Domain.Enumerations;

namespace CampusLifeOS.Application.Features.Fees.DTOs;

public record FeeStructureDto(
    Guid Id,
    string Name,
    string AcademicYear,
    Guid DepartmentId,
    string DepartmentName,
    int Semester,
    FeeType FeeType,
    string FeeTypeLabel,
    decimal Amount,
    DateOnly DueDate,
    decimal LateFeePerDay
);
