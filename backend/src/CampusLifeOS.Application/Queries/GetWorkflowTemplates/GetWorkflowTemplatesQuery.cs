using System.Collections.Generic;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.DTOs;
using MediatR;

namespace CampusLifeOS.Application.Queries.GetWorkflowTemplates;

public record GetWorkflowTemplatesQuery() : IRequest<Result<IReadOnlyList<TcWorkflowTemplateDto>>>;
