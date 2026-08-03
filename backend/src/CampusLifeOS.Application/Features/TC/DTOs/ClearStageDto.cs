using System;
using CampusLifeOS.Domain.Enumerations;

namespace CampusLifeOS.Application.Features.TC.DTOs;

public record ClearStageDto(
    Guid ApplicationId,
    ClearanceStageType StageType,
    string? Remarks
);
