using System;
using CampusLifeOS.Domain.Enumerations;

namespace CampusLifeOS.Application.Features.TC.DTOs;

public record TCDueDto(
    Guid Id,
    ClearanceStageType StageType,
    string StageTypeLabel,
    string Description,
    decimal Amount,
    Guid MarkedByUserId,
    string MarkedByName,
    DateTime MarkedAt,
    bool IsResolved,
    DateTime? ResolvedAt,
    Guid? ResolvedByUserId,
    string? ResolvedByName,
    string? ResolutionRemarks
);
