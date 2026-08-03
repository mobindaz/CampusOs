namespace CampusLifeOS.Application.Features.Reports.Queries.GetLibraryAnalytics;

using System.Threading;
using System.Threading.Tasks;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Reports.DTOs;
using CampusLifeOS.Domain.Interfaces;
using Mapster;
using MediatR;

public class GetLibraryAnalyticsQueryHandler(IAnalyticsRepository analyticsRepository) 
    : IRequestHandler<GetLibraryAnalyticsQuery, Result<LibraryAnalyticsDto>>
{
    public async Task<Result<LibraryAnalyticsDto>> Handle(GetLibraryAnalyticsQuery request, CancellationToken cancellationToken)
    {
        var model = await analyticsRepository.GetLibraryAnalyticsAsync(request.SearchParams, cancellationToken);
        var dto = model.Adapt<LibraryAnalyticsDto>();
        return Result<LibraryAnalyticsDto>.Success(dto);
    }
}
