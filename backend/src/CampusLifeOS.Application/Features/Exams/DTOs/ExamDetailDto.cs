using System;
using System.Collections.Generic;
using CampusLifeOS.Domain.Enumerations;

namespace CampusLifeOS.Application.Features.Exams.DTOs;

public record ExamDetailDto(
    Guid Id,
    string Title,
    ExamType ExamType,
    string ExamTypeLabel,
    Guid DepartmentId,
    string DepartmentName,
    Guid CourseId,
    string CourseCode,
    string CourseName,
    int Semester,
    string AcademicYear,
    DateOnly ExamDate,
    TimeOnly StartTime,
    TimeOnly EndTime,
    decimal TotalMarks,
    decimal PassingMarks,
    string Venue,
    ExamStatus Status,
    string StatusLabel,
    DateTime CreatedAt,
    int ResultsCount,
    int PassCount,
    IReadOnlyList<ExamResultDto> Results
);
