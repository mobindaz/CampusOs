namespace CampusLifeOS.Application.Features.Reports.Queries.GetRevenueAnalytics;

using System.Threading;
using System.Threading.Tasks;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Reports.DTOs;
using CampusLifeOS.Domain.Interfaces;
using Mapster;
using MediatR;

public class GetRevenueAnalyticsQueryHandler(IAnalyticsRepository analyticsRepository) 
    : IRequestHandler<GetRevenueAnalyticsQuery, Result<RevenueAnalyticsDto>>
{
    public async Task<Result<RevenueAnalyticsDto>> Handle(GetRevenueAnalyticsQuery request, CancellationToken cancellationToken)
    {
        var model = await analyticsRepository.GetRevenueAnalyticsAsync(request.SearchParams, cancellationToken);
        var dto = model.Adapt<RevenueAnalyticsDto>();
        return Result<RevenueAnalyticsDto>.Success(dto);
    }
}
