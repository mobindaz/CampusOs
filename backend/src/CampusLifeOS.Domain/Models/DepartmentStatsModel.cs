using System.Collections.Generic;

namespace CampusLifeOS.Domain.Models;

public record DepartmentStatsModel
{
    public int TotalDepartments { get; init; }
    public int TotalPrograms { get; init; }
    public int TotalFacultyCount { get; init; }
    public int TotalEnrolledStudents { get; init; }
    public Dictionary<string, int> ProgramLevelDistribution { get; init; } = new();
}
