using CampusLifeOS.Domain.Enumerations;

namespace CampusLifeOS.Domain.Models;

public record ReportCardItemModel(
    string CourseCode,
    string CourseName,
    string ExamTitle,
    ExamType ExamType,
    decimal MarksObtained,
    decimal MaxMarks,
    Grade Grade,
    bool IsPassed
);
