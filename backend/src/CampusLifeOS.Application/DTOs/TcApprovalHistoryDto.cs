using System;
using CampusLifeOS.Domain.Enumerations;

namespace CampusLifeOS.Application.DTOs;

public record TcApprovalHistoryDto(
    Guid Id,
    int? StepOrder,
    string? StepName,
    TcApprovalAction Action,
    string ActionLabel,
    Guid ActionByUserId,
    string ActionByName,
    string? ActionByRole,
    string? Remarks,
    DateTime ActionAt
);
