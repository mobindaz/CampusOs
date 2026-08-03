using System;

namespace CampusLifeOS.Application.Features.Exams.DTOs;

public record StudentMarkItemDto(
    Guid StudentId,
    string StudentEnrollmentNumber,
    string StudentName,
    decimal MarksObtained,
    string? Remarks
);
