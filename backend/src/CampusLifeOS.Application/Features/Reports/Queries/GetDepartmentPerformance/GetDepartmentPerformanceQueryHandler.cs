namespace CampusLifeOS.Application.Features.Reports.Queries.GetDepartmentPerformance;

using System.Collections.Generic;
using System.Threading;
using System.Threading.Tasks;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Reports.DTOs;
using CampusLifeOS.Domain.Interfaces;
using Mapster;
using MediatR;

public class GetDepartmentPerformanceQueryHandler(IAnalyticsRepository analyticsRepository) 
    : IRequestHandler<GetDepartmentPerformanceQuery, Result<IReadOnlyList<DepartmentPerformanceDto>>>
{
    public async Task<Result<IReadOnlyList<DepartmentPerformanceDto>>> Handle(GetDepartmentPerformanceQuery request, CancellationToken cancellationToken)
    {
        var models = await analyticsRepository.GetDepartmentPerformanceAsync(request.SearchParams, cancellationToken);
        var dtos = models.Adapt<IReadOnlyList<DepartmentPerformanceDto>>();
        return Result<IReadOnlyList<DepartmentPerformanceDto>>.Success(dtos);
    }
}
