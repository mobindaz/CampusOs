namespace CampusLifeOS.Application.Features.Reports.DTOs;

using System.Collections.Generic;

public record ExecutiveDashboardDto(
    int TotalStudents,
    int TotalTeachers,
    int TotalDepartments,
    decimal TotalRevenue,
    double AverageAttendanceRate,
    double OverallPlacementRate,
    int TotalActiveEvents,
    int TotalOpenComplaints,
    UserActivityMetricsDto UserActivity,
    AttendanceHeatmapDto Attendance,
    List<DepartmentPerformanceDto> DepartmentPerformance,
    RevenueAnalyticsDto Revenue,
    ComplaintsAnalyticsDto Complaints,
    LibraryAnalyticsDto Library,
    PlacementAnalyticsDto Placement,
    TransportAnalyticsDto Transport
);
