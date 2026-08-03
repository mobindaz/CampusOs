namespace CampusLifeOS.Application.Features.Reports.Queries.GetExecutiveDashboard;

using System.Threading;
using System.Threading.Tasks;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Reports.DTOs;
using CampusLifeOS.Domain.Interfaces;
using Mapster;
using MediatR;

public class GetExecutiveDashboardQueryHandler(IAnalyticsRepository analyticsRepository) 
    : IRequestHandler<GetExecutiveDashboardQuery, Result<ExecutiveDashboardDto>>
{
    public async Task<Result<ExecutiveDashboardDto>> Handle(GetExecutiveDashboardQuery request, CancellationToken cancellationToken)
    {
        var model = await analyticsRepository.GetExecutiveDashboardAsync(request.SearchParams, cancellationToken);
        var dto = model.Adapt<ExecutiveDashboardDto>();
        return Result<ExecutiveDashboardDto>.Success(dto);
    }
}
