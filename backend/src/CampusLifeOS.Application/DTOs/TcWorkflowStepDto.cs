using System;
using CampusLifeOS.Domain.Enumerations;

namespace CampusLifeOS.Application.DTOs;

public record TcWorkflowStepDto(
    Guid Id,
    int StepOrder,
    TcStepType StepType,
    string StepTypeLabel,
    string StepName,
    string? Description,
    string? RequiredRoleOrPermission,
    bool IsMandatory,
    bool AutoApproveIfNotApplicable,
    int EstimatedDays
);
