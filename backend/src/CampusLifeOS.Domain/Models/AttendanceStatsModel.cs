using System.Collections.Generic;

namespace CampusLifeOS.Domain.Models;

/// <summary>
/// Statistical model for attendance data.
/// </summary>
public record AttendanceStatsModel
{
    public int TotalRecords { get; init; }
    public int PresentCount { get; init; }
    public int AbsentCount { get; init; }
    public int LateCount { get; init; }
    public int ExcusedCount { get; init; }
    public double AverageAttendancePercentage { get; init; }
    public Dictionary<string, int> StatusBreakdown { get; init; } = [];
    public Dictionary<string, double> DepartmentBreakdown { get; init; } = [];
}
