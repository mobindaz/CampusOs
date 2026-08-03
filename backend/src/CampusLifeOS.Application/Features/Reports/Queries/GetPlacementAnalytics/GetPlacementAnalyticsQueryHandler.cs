namespace CampusLifeOS.Application.Features.Reports.Queries.GetPlacementAnalytics;

using System.Threading;
using System.Threading.Tasks;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Reports.DTOs;
using CampusLifeOS.Domain.Interfaces;
using Mapster;
using MediatR;

public class GetPlacementAnalyticsQueryHandler(IAnalyticsRepository analyticsRepository) 
    : IRequestHandler<GetPlacementAnalyticsQuery, Result<PlacementAnalyticsDto>>
{
    public async Task<Result<PlacementAnalyticsDto>> Handle(GetPlacementAnalyticsQuery request, CancellationToken cancellationToken)
    {
        var model = await analyticsRepository.GetPlacementAnalyticsAsync(request.SearchParams, cancellationToken);
        var dto = model.Adapt<PlacementAnalyticsDto>();
        return Result<PlacementAnalyticsDto>.Success(dto);
    }
}
