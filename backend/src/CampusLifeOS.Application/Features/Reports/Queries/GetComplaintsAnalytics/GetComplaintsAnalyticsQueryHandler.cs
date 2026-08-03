namespace CampusLifeOS.Application.Features.Reports.Queries.GetComplaintsAnalytics;

using System.Threading;
using System.Threading.Tasks;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Reports.DTOs;
using CampusLifeOS.Domain.Interfaces;
using Mapster;
using MediatR;

public class GetComplaintsAnalyticsQueryHandler(IAnalyticsRepository analyticsRepository) 
    : IRequestHandler<GetComplaintsAnalyticsQuery, Result<ComplaintsAnalyticsDto>>
{
    public async Task<Result<ComplaintsAnalyticsDto>> Handle(GetComplaintsAnalyticsQuery request, CancellationToken cancellationToken)
    {
        var model = await analyticsRepository.GetComplaintsAnalyticsAsync(request.SearchParams, cancellationToken);
        var dto = model.Adapt<ComplaintsAnalyticsDto>();
        return Result<ComplaintsAnalyticsDto>.Success(dto);
    }
}
