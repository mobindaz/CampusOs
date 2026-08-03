using System;
using CampusLifeOS.Domain.Enumerations;

namespace CampusLifeOS.Application.Features.Fees.DTOs;

public record UpdateFeeStructureDto(
    string Name,
    string AcademicYear,
    Guid DepartmentId,
    string DepartmentName,
    int Semester,
    FeeType FeeType,
    decimal Amount,
    DateOnly DueDate,
    decimal LateFeePerDay
);
