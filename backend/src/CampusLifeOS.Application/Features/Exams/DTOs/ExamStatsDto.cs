using System.Collections.Generic;

namespace CampusLifeOS.Application.Features.Exams.DTOs;

public record ExamStatsDto(
    int TotalExamsScheduled,
    int TotalResultsEntered,
    int TotalPassed,
    int TotalFailed,
    decimal OverallPassPercentage,
    decimal AverageMarksPercentage,
    Dictionary<string, int> GradeDistribution
);
