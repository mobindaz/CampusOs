using System;
using CampusLifeOS.Domain.Enumerations;

namespace CampusLifeOS.Application.Features.Exams.DTOs;

public record ExamListItemDto(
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
    string StatusLabel
);
