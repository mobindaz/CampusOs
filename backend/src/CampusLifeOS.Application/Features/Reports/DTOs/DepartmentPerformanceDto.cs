namespace CampusLifeOS.Application.Features.Reports.DTOs;

using System;

public record DepartmentPerformanceDto(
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
