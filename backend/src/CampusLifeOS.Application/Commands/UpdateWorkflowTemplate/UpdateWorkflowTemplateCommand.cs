using System;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.DTOs;
using MediatR;

namespace CampusLifeOS.Application.Commands.UpdateWorkflowTemplate;

public record UpdateWorkflowTemplateCommand(Guid Id, UpdateWorkflowTemplateDto Data) : IRequest<Result<TcWorkflowTemplateDto>>;
