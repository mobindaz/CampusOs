namespace CampusLifeOS.Domain.Models;

using System;

public record DepartmentPerformanceModel(
    Guid DepartmentId,
    string DepartmentCode,
    string DepartmentName,
    int StudentCount,
    int FacultyCount,
    double AverageAttendance,
    double PassPercentage,
    double PlacementRate,
    decimal TotalRevenueCollected
);
