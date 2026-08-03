using System;

namespace CampusLifeOS.Application.Features.TC.DTOs;

public record TCWorkflowConfigDto(
    Guid Id,
    Guid? DepartmentId,
    string? DepartmentName,
    string WorkflowName,
    string ActiveStagesJson,
    bool IsActive
);
