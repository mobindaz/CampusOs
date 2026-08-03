using System;
using CampusLifeOS.Domain.Enumerations;

namespace CampusLifeOS.Application.Features.TC.DTOs;

public record MarkDueDto(
    Guid ApplicationId,
    ClearanceStageType StageType,
    string Description,
    decimal Amount
);
