using System;
using System.Collections.Generic;

namespace CampusLifeOS.Application.DTOs;

public record TcWorkflowTemplateDto(
    Guid Id,
    string TemplateName,
    string Description,
    bool IsDefault,
    bool IsActive,
    List<TcWorkflowStepDto> Steps,
    int StepCount,
    DateTime CreatedAt
);
