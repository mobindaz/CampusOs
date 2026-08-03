namespace CampusLifeOS.Domain.Models;

using System;

public record HeatmapCellModel(
    DateOnly Date,
    string DayOfWeek,
    double ValuePercentage,
    int TotalStudentsMarked
);
