using System.Collections.Generic;
using System.Threading;
using System.Threading.Tasks;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.TC.DTOs;
using CampusLifeOS.Domain.Interfaces;
using MediatR;

namespace CampusLifeOS.Application.Features.TC.Queries.GetTCApplications;

public class GetTCApplicationsQueryHandler(
    ITCApplicationRepository repository)
    : IRequestHandler<GetTCApplicationsQuery, Result<PaginatedList<TCApplicationDto>>>
{
    public async Task<Result<PaginatedList<TCApplicationDto>>> Handle(GetTCApplicationsQuery request, CancellationToken cancellationToken)
    {
        var (items, totalCount) = await repository.GetAllAsync(request.Params, cancellationToken);
        
        var paginated = new PaginatedList<TCApplicationDto>(
            [], // map items here
            totalCount, 
            request.Params.PageNumber, 
            request.Params.PageSize);
            
        return Result<PaginatedList<TCApplicationDto>>.Success(paginated);
    }
}
