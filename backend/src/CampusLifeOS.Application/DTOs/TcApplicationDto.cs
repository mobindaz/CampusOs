using System;
using System.Collections.Generic;
using CampusLifeOS.Domain.Enumerations;

namespace CampusLifeOS.Application.DTOs;

public record TcApplicationDto(
    Guid Id,
    string ApplicationNumber,
    Guid StudentId,
    string StudentName,
    string StudentEnrollmentNumber,
    string StudentEmail,
    string StudentDepartment,
    string StudentProgram,
    DateOnly AdmissionDate,
    DateOnly LastAttendanceDate,
    string ReasonForLeaving,
    TcApplicationStatus Status,
    string StatusLabel,
    Guid WorkflowTemplateId,
    string WorkflowTemplateName,
    int CurrentStepOrder,
    string CurrentStepName,
    DateTime AppliedAt,
    DateTime? CompletedAt,
    Guid? CertificateId,
    string? Remarks,
    decimal ProgressPercentage,
    List<TcApplicationStepDto> Steps,
    List<TcApprovalHistoryDto> ApprovalHistory,
    DateTime CreatedAt
);
