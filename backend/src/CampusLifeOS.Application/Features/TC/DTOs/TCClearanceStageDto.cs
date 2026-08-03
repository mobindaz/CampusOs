using System;
using CampusLifeOS.Domain.Enumerations;

namespace CampusLifeOS.Application.Features.TC.DTOs;

public record TCClearanceStageDto(
    Guid Id,
    ClearanceStageType StageType,
    string StageTypeLabel,
    string StageName,
    int StepOrder,
    bool IsMandatory,
    StageStatus Status,
    string StatusLabel,
    Guid? ApproverUserId,
    string? ApproverName,
    DateTime? ProcessedAt,
    string? Remarks
);
