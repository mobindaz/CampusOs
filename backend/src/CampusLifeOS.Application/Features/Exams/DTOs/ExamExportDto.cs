using System;
using CampusLifeOS.Domain.Enumerations;

namespace CampusLifeOS.Application.Features.Exams.DTOs;

public record ExamExportDto(
    string Title,
    ExamType ExamType,
    string CourseCode,
    string CourseName,
    int Semester,
    string AcademicYear,
    DateOnly ExamDate,
    string Timing,
    decimal TotalMarks,
    decimal PassingMarks,
    string Venue,
    ExamStatus Status
);
