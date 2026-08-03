using System;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.TC.DTOs;
using MediatR;

namespace CampusLifeOS.Application.Features.TC.Commands.SaveWorkflowConfig;

public record SaveWorkflowConfigCommand(Guid? DepartmentId, string WorkflowName, string ActiveStagesJson) : IRequest<Result<TCWorkflowConfigDto>>;
