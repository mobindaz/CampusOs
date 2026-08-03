using System.Collections.Generic;

namespace CampusLifeOS.Domain.Models;

public record ExamStatsModel(
    int TotalExamsScheduled,
    int TotalResultsEntered,
    int TotalPassed,
    int TotalFailed,
    decimal OverallPassPercentage,
    decimal AverageMarksPercentage,
    Dictionary<string, int> GradeDistribution
);
