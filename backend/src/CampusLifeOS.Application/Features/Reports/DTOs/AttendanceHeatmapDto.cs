namespace CampusLifeOS.Application.Features.Reports.DTOs;

using System.Collections.Generic;
using CampusLifeOS.Domain.Models;

public record AttendanceHeatmapDto(
    double AverageAttendancePercentage,
    int TotalClassesConducted,
    List<HeatmapCellModel> DailyHeatmap,
    Dictionary<string, double> DepartmentBreakdown
);
