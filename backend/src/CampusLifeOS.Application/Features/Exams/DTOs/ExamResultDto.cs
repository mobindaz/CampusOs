using System;
using CampusLifeOS.Domain.Enumerations;

namespace CampusLifeOS.Application.Features.Exams.DTOs;

public record ExamResultDto(
    Guid Id,
    Guid ExamId,
    string ExamTitle,
    Guid StudentId,
    string StudentEnrollmentNumber,
    string StudentName,
    decimal MarksObtained,
    decimal MaxMarks,
    decimal Percentage,
    Grade Grade,
    string GradeLabel,
    bool IsPassed,
    string? Remarks
);
