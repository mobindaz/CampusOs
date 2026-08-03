using System;
using CampusLifeOS.Domain.Enumerations;

namespace CampusLifeOS.Application.Features.Departments.DTOs;

public record CourseProgramDto
{
    public Guid Id { get; init; }
    public Guid DepartmentId { get; init; }
    public string DepartmentName { get; init; } = string.Empty;
    public string ProgramCode { get; init; } = string.Empty;
    public string ProgramName { get; init; } = string.Empty;
    public DegreeLevel DegreeLevel { get; init; }
    public string DegreeLevelLabel => DegreeLevel.ToString();
    public int DurationYears { get; init; }
    public int TotalSemesters { get; init; }
    public int TotalCredits { get; init; }
    public DepartmentStatus Status { get; init; }
    public string StatusLabel => Status.ToString();
}
