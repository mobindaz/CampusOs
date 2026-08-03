namespace CampusLifeOS.Application.Features.Reports.Queries.GetUserActivityAnalytics;

using System.Threading;
using System.Threading.Tasks;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Reports.DTOs;
using CampusLifeOS.Domain.Interfaces;
using Mapster;
using MediatR;

public class GetUserActivityAnalyticsQueryHandler(IAnalyticsRepository analyticsRepository) 
    : IRequestHandler<GetUserActivityAnalyticsQuery, Result<UserActivityMetricsDto>>
{
    public async Task<Result<UserActivityMetricsDto>> Handle(GetUserActivityAnalyticsQuery request, CancellationToken cancellationToken)
    {
        var model = await analyticsRepository.GetUserActivityAnalyticsAsync(request.SearchParams, cancellationToken);
        var dto = model.Adapt<UserActivityMetricsDto>();
        return Result<UserActivityMetricsDto>.Success(dto);
    }
}
