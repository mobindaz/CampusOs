using System.Collections.Generic;

namespace CampusLifeOS.Application.DTOs;

public record CreateWorkflowTemplateDto(
    string TemplateName,
    string Description,
    bool IsDefault,
    List<CreateWorkflowStepDto> Steps
);
