namespace CampusLifeOS.Application.Features.Reports.Queries.GetTransportAnalytics;

using System.Threading;
using System.Threading.Tasks;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Reports.DTOs;
using CampusLifeOS.Domain.Interfaces;
using Mapster;
using MediatR;

public class GetTransportAnalyticsQueryHandler(IAnalyticsRepository analyticsRepository) 
    : IRequestHandler<GetTransportAnalyticsQuery, Result<TransportAnalyticsDto>>
{
    public async Task<Result<TransportAnalyticsDto>> Handle(GetTransportAnalyticsQuery request, CancellationToken cancellationToken)
    {
        var model = await analyticsRepository.GetTransportAnalyticsAsync(request.SearchParams, cancellationToken);
        var dto = model.Adapt<TransportAnalyticsDto>();
        return Result<TransportAnalyticsDto>.Success(dto);
    }
}
