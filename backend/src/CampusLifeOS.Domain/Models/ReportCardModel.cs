using System;
using System.Collections.Generic;

namespace CampusLifeOS.Domain.Models;

public record ReportCardModel(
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
    List<ReportCardItemModel> Results
);
