using System.Threading;
using System.Threading.Tasks;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.TC.DTOs;
using CampusLifeOS.Domain.Interfaces;
using MediatR;

namespace CampusLifeOS.Application.Features.TC.Queries.GetWorkflowConfig;

public class GetWorkflowConfigQueryHandler(
    ITCWorkflowConfigRepository repository)
    : IRequestHandler<GetWorkflowConfigQuery, Result<TCWorkflowConfigDto>>
{
    public async Task<Result<TCWorkflowConfigDto>> Handle(GetWorkflowConfigQuery request, CancellationToken cancellationToken)
    {
        var config = await repository.GetActiveConfigAsync(request.DepartmentId, cancellationToken);
        if (config == null) return Result<TCWorkflowConfigDto>.Failure("No config found.");

        return Result<TCWorkflowConfigDto>.Success(new TCWorkflowConfigDto(
            config.Id, config.DepartmentId, config.DepartmentName, config.WorkflowName, config.ActiveStagesJson, config.IsActive
        ));
    }
}
