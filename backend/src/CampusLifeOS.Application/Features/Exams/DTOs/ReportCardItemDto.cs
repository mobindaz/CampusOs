using CampusLifeOS.Domain.Enumerations;

namespace CampusLifeOS.Application.Features.Exams.DTOs;

public record ReportCardItemDto(
    string CourseCode,
    string CourseName,
    string ExamTitle,
    ExamType ExamType,
    decimal MarksObtained,
    decimal MaxMarks,
    Grade Grade,
    string GradeLabel,
    bool IsPassed
);
