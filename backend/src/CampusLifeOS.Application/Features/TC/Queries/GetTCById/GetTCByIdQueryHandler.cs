using System.Threading;
using System.Threading.Tasks;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.TC.DTOs;
using CampusLifeOS.Domain.Interfaces;
using MediatR;

namespace CampusLifeOS.Application.Features.TC.Queries.GetTCById;

public class GetTCByIdQueryHandler(
    ITCApplicationRepository repository)
    : IRequestHandler<GetTCByIdQuery, Result<TCApplicationDto>>
{
    public async Task<Result<TCApplicationDto>> Handle(GetTCByIdQuery request, CancellationToken cancellationToken)
    {
        var application = await repository.GetByIdAsync(request.Id, cancellationToken, true);
        if (application == null)
            return Result<TCApplicationDto>.Failure("Not Found");
            
        return Result<TCApplicationDto>.Success(default!); // mapped dto
    }
}
