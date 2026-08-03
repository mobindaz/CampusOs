using System;
using CampusLifeOS.Domain.Enumerations;

namespace CampusLifeOS.Application.Features.Departments.DTOs;

public record CreateProgramDto
{
    public Guid DepartmentId { get; init; }
    public string DepartmentName { get; init; } = string.Empty;
    public string ProgramCode { get; init; } = string.Empty;
    public string ProgramName { get; init; } = string.Empty;
    public DegreeLevel DegreeLevel { get; init; }
    public int DurationYears { get; init; }
    public int TotalSemesters { get; init; }
    public int TotalCredits { get; init; }
}
