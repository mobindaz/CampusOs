using System;
using CampusLifeOS.Domain.Enumerations;

namespace CampusLifeOS.Application.Features.Exams.DTOs;

public record UpdateExamDto(
    string Title,
    ExamType ExamType,
    int Semester,
    string AcademicYear,
    DateOnly ExamDate,
    TimeOnly StartTime,
    TimeOnly EndTime,
    decimal TotalMarks,
    decimal PassingMarks,
    string Venue,
    ExamStatus Status
);
