using System;
using System.Collections.Generic;
using CampusLifeOS.Domain.Enumerations;

namespace CampusLifeOS.Application.Features.TC.DTOs;

public record TCApplicationDto(
    Guid Id,
    string CertificateNumber,
    Guid StudentId,
    string StudentEnrollmentNumber,
    string StudentName,
    string DepartmentName,
    string CourseName,
    string AcademicYear,
    string ReasonForLeaving,
    string CharacterAndConduct,
    DateTime DateOfApplication,
    DateTime? DateOfIssue,
    TCStatus Status,
    string StatusLabel,
    string? DigitalSignatureHash,
    string? VerificationQrCodeUrl,
    int PendingDuesCount,
    List<TCClearanceStageDto> Stages,
    List<TCDueDto> Dues,
    List<TCHistoryLogDto> HistoryLogs
);
