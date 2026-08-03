using System.Collections.Generic;

namespace CampusLifeOS.Application.Features.Departments.DTOs;

public record DepartmentStatsDto
{
    public int TotalDepartments { get; init; }
    public int TotalPrograms { get; init; }
    public int TotalFacultyCount { get; init; }
    public int TotalEnrolledStudents { get; init; }
    public Dictionary<string, int> ProgramLevelDistribution { get; init; } = new();
}
