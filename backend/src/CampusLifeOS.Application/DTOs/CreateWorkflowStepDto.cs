using CampusLifeOS.Domain.Enumerations;

namespace CampusLifeOS.Application.DTOs;

public record CreateWorkflowStepDto(
    int StepOrder,
    TcStepType StepType,
    string StepName,
    string? Description,
    string? RequiredRoleOrPermission,
    bool IsMandatory,
    bool AutoApproveIfNotApplicable,
    int EstimatedDays
);
