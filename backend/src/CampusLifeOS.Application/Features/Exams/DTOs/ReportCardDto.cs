using System;
using System.Collections.Generic;

namespace CampusLifeOS.Application.Features.Exams.DTOs;

public record ReportCardDto(
    Guid StudentId,
    string EnrollmentNumber,
    string StudentName,
    string DepartmentName,
    string AcademicYear,
    int TotalExams,
    decimal TotalMarksObtained,
    decimal TotalMaxMarks,
    decimal OverallPercentage,
    decimal OverallGPA,
    List<ReportCardItemDto> Results
);
