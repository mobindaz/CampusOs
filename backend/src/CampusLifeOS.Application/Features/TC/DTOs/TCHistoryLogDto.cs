using System;

namespace CampusLifeOS.Application.Features.TC.DTOs;

public record TCHistoryLogDto(
    Guid Id,
    string Action,
    Guid PerformedByUserId,
    string PerformedByName,
    DateTime Timestamp,
    string? Details
);
