using System.Threading;
using System.Threading.Tasks;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.TC.DTOs;
using CampusLifeOS.Domain.Entities.TC;
using CampusLifeOS.Domain.Interfaces;
using MediatR;

namespace CampusLifeOS.Application.Features.TC.Commands.SaveWorkflowConfig;

public class SaveWorkflowConfigCommandHandler(
    ITCWorkflowConfigRepository repository)
    : IRequestHandler<SaveWorkflowConfigCommand, Result<TCWorkflowConfigDto>>
{
    public async Task<Result<TCWorkflowConfigDto>> Handle(SaveWorkflowConfigCommand request, CancellationToken cancellationToken)
    {
        var config = await repository.GetActiveConfigAsync(request.DepartmentId, cancellationToken);
        if (config == null)
        {
            config = TCWorkflowConfig.Create(request.WorkflowName, request.ActiveStagesJson, request.DepartmentId);
            await repository.AddAsync(config, cancellationToken);
        }
        else
        {
            config.Update(request.WorkflowName, request.ActiveStagesJson);
            await repository.UpdateAsync(config, cancellationToken);
        }

        var dto = new TCWorkflowConfigDto(config.Id, config.DepartmentId, config.DepartmentName, config.WorkflowName, config.ActiveStagesJson, config.IsActive);
        return Result<TCWorkflowConfigDto>.Success(dto);
    }
}
