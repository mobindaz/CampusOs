using System;
using System.Threading;
using System.Threading.Tasks;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.TC.DTOs;
using CampusLifeOS.Domain.Interfaces;
using MediatR;

namespace CampusLifeOS.Application.Features.TC.Commands.ClearStage;

public class ClearStageCommandHandler(
    ITCApplicationRepository repository)
    : IRequestHandler<ClearStageCommand, Result<TCApplicationDto>>
{
    public async Task<Result<TCApplicationDto>> Handle(ClearStageCommand request, CancellationToken cancellationToken)
    {
        var application = await repository.GetByIdAsync(request.Data.ApplicationId, cancellationToken, true);
        if (application == null)
            return Result<TCApplicationDto>.Failure("TC Application not found.");

        try
        {
            application.ClearStage(request.Data.StageType, Guid.NewGuid(), "Admin User", request.Data.Remarks);
            await repository.UpdateAsync(application, cancellationToken);
            
            // Map and return
            return Result<TCApplicationDto>.Success(default!); // Dummy
        }
        catch (Exception ex)
        {
            return Result<TCApplicationDto>.Failure(ex.Message);
        }
    }
}
