using System;
using CampusLifeOS.Domain.Enumerations;

namespace CampusLifeOS.Application.DTOs;

public record TcApplicationStepDto(
    Guid Id,
    int StepOrder,
    TcStepType StepType,
    string StepTypeLabel,
    string StepName,
    TcStepStatus Status,
    string StatusLabel,
    bool IsMandatory,
    string? AssignedToName,
    string? ApprovedByName,
    DateTime? ApprovedAt,
    string? RejectedByName,
    DateTime? RejectedAt,
    string? RejectionReason,
    string? SkippedByName,
    DateTime? SkippedAt,
    string? SkipReason,
    string? Remarks,
    DateTime? DueDate,
    bool IsOverdue
);
