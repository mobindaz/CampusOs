using System.Threading;
using System.Threading.Tasks;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.TC.DTOs;
using CampusLifeOS.Domain.Interfaces;
using MediatR;

namespace CampusLifeOS.Application.Features.TC.Queries.GetTCStats;

public class GetTCStatsQueryHandler(
    ITCApplicationRepository repository)
    : IRequestHandler<GetTCStatsQuery, Result<TCStatsDto>>
{
    public async Task<Result<TCStatsDto>> Handle(GetTCStatsQuery request, CancellationToken cancellationToken)
    {
        var stats = await repository.GetStatsAsync(cancellationToken);
        return Result<TCStatsDto>.Success(new TCStatsDto(
            stats.TotalApplications, stats.InClearanceCount, stats.DuesPendingCount,
            stats.ApprovedCount, stats.IssuedCount, stats.AverageProcessingDays
        ));
    }
}
