using System;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.TC.DTOs;
using MediatR;

namespace CampusLifeOS.Application.Features.TC.Queries.GetWorkflowConfig;

public record GetWorkflowConfigQuery(Guid? DepartmentId) : IRequest<Result<TCWorkflowConfigDto>>;
