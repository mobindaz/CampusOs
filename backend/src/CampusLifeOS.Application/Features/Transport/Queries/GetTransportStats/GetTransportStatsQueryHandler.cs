using System.Threading;
using System.Threading.Tasks;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Transport.DTOs;
using CampusLifeOS.Domain.Interfaces;
using MediatR;

namespace CampusLifeOS.Application.Features.Transport.Queries.GetTransportStats;

public class GetTransportStatsQueryHandler : IRequestHandler<GetTransportStatsQuery, Result<TransportStatsDto>>
{
    private readonly IBusRouteRepository _repository;

    public GetTransportStatsQueryHandler(IBusRouteRepository repository)
    {
        _repository = repository;
    }

    public async Task<Result<TransportStatsDto>> Handle(GetTransportStatsQuery request, CancellationToken cancellationToken)
    {
        var stats = await _repository.GetStatsAsync(cancellationToken);
        
        var dto = new TransportStatsDto(
            stats.TotalRoutes,
            stats.ActiveBusesCount,
            stats.TotalPassHoldersCount,
            stats.TotalMonthlyRevenue,
            stats.RouteOccupancyRates);

        return Result<TransportStatsDto>.Success(dto);
    }
}
