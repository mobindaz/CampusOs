namespace CampusLifeOS.Domain.Models;

using System.Collections.Generic;

public record AttendanceHeatmapModel(
    double AverageAttendancePercentage,
    int TotalClassesConducted,
    List<HeatmapCellModel> DailyHeatmap,
    Dictionary<string, double> DepartmentBreakdown
);
