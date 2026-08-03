using MediatR;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Hostel.DTOs;
using CampusLifeOS.Domain.Interfaces;

namespace CampusLifeOS.Application.Features.Hostel.Queries.GetHostelStats;

public class GetHostelStatsQueryHandler(IRoomAllocationRepository repository) : IRequestHandler<GetHostelStatsQuery, Result<HostelStatsDto>>
{
    public async Task<Result<HostelStatsDto>> Handle(GetHostelStatsQuery request, CancellationToken cancellationToken)
    {
        var stats = await repository.GetStatsAsync(cancellationToken);
        return Result<HostelStatsDto>.Success(new HostelStatsDto(stats.TotalBlocks, stats.TotalBeds, stats.OccupiedBeds, stats.AvailableBeds, stats.OccupancyRatePercentage, stats.MonthlyRevenue, stats.BlockOccupancies));
    }
}
