using System;

namespace CampusLifeOS.Application.Features.TC.DTOs;

public record ResolveDueDto(
    Guid DueId,
    string? Remarks
);
