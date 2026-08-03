using System;

namespace CampusLifeOS.Application.Features.Exams.DTOs;

public record EnterMarksDto(
    Guid ExamId,
    Guid StudentId,
    string StudentEnrollmentNumber,
    string StudentName,
    decimal MarksObtained,
    string? Remarks
);
