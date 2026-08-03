using System.Linq;
using System.Threading;
using System.Threading.Tasks;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Transport.DTOs;
using CampusLifeOS.Domain.Interfaces;
using MediatR;

namespace CampusLifeOS.Application.Features.Transport.Queries.GetBusRouteById;

public class GetBusRouteByIdQueryHandler : IRequestHandler<GetBusRouteByIdQuery, Result<BusRouteDto>>
{
    private readonly IBusRouteRepository _repository;

    public GetBusRouteByIdQueryHandler(IBusRouteRepository repository)
    {
        _repository = repository;
    }

    public async Task<Result<BusRouteDto>> Handle(GetBusRouteByIdQuery request, CancellationToken cancellationToken)
    {
        var route = await _repository.GetByIdAsync(request.Id, cancellationToken, true);
        if (route == null)
        {
            return Result<BusRouteDto>.Failure(new Error("NotFound", "Bus route not found."));
        }

        var dto = new BusRouteDto(
            route.Id,
            route.RouteName,
            route.RouteNumber,
            route.StartPoint,
            route.EndPoint,
            route.Stops,
            route.Stops.Split(',').Select(s => s.Trim()).ToList(),
            route.DistanceKm,
            route.MonthlyFee,
            route.MorningPickUpTime,
            route.EveningDropTime,
            route.TotalSeats,
            route.AvailableSeats,
            route.AssignedVehicleNumber,
            route.DriverName,
            route.DriverPhone,
            route.Status,
            route.Status.ToString(),
            route.Passes.Count(p => p.Status == Domain.Enumerations.PassStatus.Active),
            route.CreatedAt);

        return Result<BusRouteDto>.Success(dto);
    }
}
