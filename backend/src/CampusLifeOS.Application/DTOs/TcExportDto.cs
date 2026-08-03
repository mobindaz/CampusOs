using System;

namespace CampusLifeOS.Application.DTOs;

public record TcExportDto(
    string ApplicationNumber,
    string StudentName,
    string EnrollmentNumber,
    string Department,
    string Program,
    string Status,
    string CurrentStep,
    DateTime AppliedAt,
    DateTime? CompletedAt,
    int? ProcessingDays
);
