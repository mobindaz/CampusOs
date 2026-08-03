using System.Threading;
using System.Threading.Tasks;
using MediatR;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Domain.Interfaces;
using CampusLifeOS.Application.Features.Events.DTOs;

namespace CampusLifeOS.Application.Features.Events.Queries.GetEventStats;

public class GetEventStatsQueryHandler(ICampusEventRepository repository) : IRequestHandler<GetEventStatsQuery, Result<EventStatsDto>>
{
    public async Task<Result<EventStatsDto>> Handle(GetEventStatsQuery request, CancellationToken cancellationToken)
    {
        var stats = await repository.GetStatsAsync(cancellationToken);
        return Result<EventStatsDto>.Success(new EventStatsDto(
            stats.TotalEvents,
            stats.UpcomingEvents,
            stats.OngoingEvents,
            stats.CompletedEvents,
            stats.TotalRegistrations,
            stats.AverageAttendanceRate
        ));
    }
}
