using System;
using System.Threading;
using System.Threading.Tasks;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.TC.DTOs;
using CampusLifeOS.Domain.Interfaces;
using MediatR;

namespace CampusLifeOS.Application.Features.TC.Commands.MarkDue;

public class MarkDueCommandHandler(
    ITCApplicationRepository repository)
    : IRequestHandler<MarkDueCommand, Result<TCApplicationDto>>
{
    public async Task<Result<TCApplicationDto>> Handle(MarkDueCommand request, CancellationToken cancellationToken)
    {
        var application = await repository.GetByIdAsync(request.Data.ApplicationId, cancellationToken, true);
        if (application == null)
            return Result<TCApplicationDto>.Failure("TC Application not found.");

        try
        {
            application.MarkDueOnStage(request.Data.StageType, request.Data.Description, request.Data.Amount, Guid.NewGuid(), "Admin User");
            await repository.UpdateAsync(application, cancellationToken);
            
            return Result<TCApplicationDto>.Success(default!); // Dummy return
        }
        catch (Exception ex)
        {
            return Result<TCApplicationDto>.Failure(ex.Message);
        }
    }
}
