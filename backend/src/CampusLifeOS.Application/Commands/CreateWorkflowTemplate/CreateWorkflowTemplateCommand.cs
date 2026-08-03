using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.DTOs;
using MediatR;

namespace CampusLifeOS.Application.Commands.CreateWorkflowTemplate;

public record CreateWorkflowTemplateCommand(CreateWorkflowTemplateDto Data) : IRequest<Result<TcWorkflowTemplateDto>>;
