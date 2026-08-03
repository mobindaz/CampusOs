using System.Collections.Generic;

namespace CampusLifeOS.Application.Features.Students.DTOs;

public record StudentStatsDto
{
    public int TotalStudents { get; init; }
    public int ActiveStudents { get; init; }
    public int InactiveStudents { get; init; }
    public int GraduatedStudents { get; init; }
    public int HostelResidents { get; init; }
    public int TransportUsers { get; init; }
    public int ScholarshipHolders { get; init; }
    public int NewAdmissionsThisMonth { get; init; }
    public Dictionary<string, int> GenderBreakdown { get; init; } = new();
    public Dictionary<string, int> StatusBreakdown { get; init; } = new();
    public Dictionary<string, int> SemesterBreakdown { get; init; } = new();
}
