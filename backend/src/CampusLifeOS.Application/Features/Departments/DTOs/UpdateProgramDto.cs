using CampusLifeOS.Domain.Enumerations;

namespace CampusLifeOS.Application.Features.Departments.DTOs;

public record UpdateProgramDto
{
    public string ProgramName { get; init; } = string.Empty;
    public DegreeLevel DegreeLevel { get; init; }
    public int DurationYears { get; init; }
    public int TotalSemesters { get; init; }
    public int TotalCredits { get; init; }
    public DepartmentStatus Status { get; init; }
}
