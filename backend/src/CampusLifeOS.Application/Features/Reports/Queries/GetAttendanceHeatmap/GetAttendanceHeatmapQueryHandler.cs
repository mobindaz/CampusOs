namespace CampusLifeOS.Application.Features.Reports.Queries.GetAttendanceHeatmap;

using System.Threading;
using System.Threading.Tasks;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Reports.DTOs;
using CampusLifeOS.Domain.Interfaces;
using Mapster;
using MediatR;

public class GetAttendanceHeatmapQueryHandler(IAnalyticsRepository analyticsRepository) 
    : IRequestHandler<GetAttendanceHeatmapQuery, Result<AttendanceHeatmapDto>>
{
    public async Task<Result<AttendanceHeatmapDto>> Handle(GetAttendanceHeatmapQuery request, CancellationToken cancellationToken)
    {
        var model = await analyticsRepository.GetAttendanceHeatmapAsync(request.SearchParams, cancellationToken);
        var dto = model.Adapt<AttendanceHeatmapDto>();
        return Result<AttendanceHeatmapDto>.Success(dto);
    }
}
