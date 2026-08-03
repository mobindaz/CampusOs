namespace CampusLifeOS.Domain.Models;

using System.Collections.Generic;

public record ExecutiveDashboardModel(
    int TotalStudents,
    int TotalTeachers,
    int TotalDepartments,
    decimal TotalRevenue,
    double AverageAttendanceRate,
    double OverallPlacementRate,
    int TotalActiveEvents,
    int TotalOpenComplaints,
    UserActivityMetricsModel UserActivity,
    AttendanceHeatmapModel Attendance,
    List<DepartmentPerformanceModel> DepartmentPerformance,
    RevenueAnalyticsModel Revenue,
    ComplaintsAnalyticsModel Complaints,
    LibraryAnalyticsModel Library,
    PlacementAnalyticsModel Placement,
    TransportAnalyticsModel Transport
);
