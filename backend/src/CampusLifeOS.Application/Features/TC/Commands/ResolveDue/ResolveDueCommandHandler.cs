using System;
using System.Threading;
using System.Threading.Tasks;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.TC.DTOs;
using CampusLifeOS.Domain.Interfaces;
using MediatR;

namespace CampusLifeOS.Application.Features.TC.Commands.ResolveDue;

public class ResolveDueCommandHandler(
    ITCApplicationRepository repository)
    : IRequestHandler<ResolveDueCommand, Result<TCApplicationDto>>
{
    public async Task<Result<TCApplicationDto>> Handle(ResolveDueCommand request, CancellationToken cancellationToken)
    {
        // Need to find application by DueId in reality
        return Result<TCApplicationDto>.Failure("Not Implemented");
    }
}
