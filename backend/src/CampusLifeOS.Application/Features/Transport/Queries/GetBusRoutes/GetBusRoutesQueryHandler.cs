using System.Linq;
using System.Threading;
using System.Threading.Tasks;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Transport.DTOs;
using CampusLifeOS.Domain.Interfaces;
using MediatR;

namespace CampusLifeOS.Application.Features.Transport.Queries.GetBusRoutes;

public class GetBusRoutesQueryHandler : IRequestHandler<GetBusRoutesQuery, Result<PaginatedList<BusRouteDto>>>
{
    private readonly IBusRouteRepository _repository;

    public GetBusRoutesQueryHandler(IBusRouteRepository repository)
    {
        _repository = repository;
    }

    public async Task<Result<PaginatedList<BusRouteDto>>> Handle(GetBusRoutesQuery request, CancellationToken cancellationToken)
    {
        var (items, totalCount) = await _repository.GetAllAsync(request.Params, cancellationToken);

        var dtos = items.Select(route => new BusRouteDto(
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
            route.CreatedAt)).ToList();

        var pagedList = new PaginatedList<BusRouteDto>(dtos, totalCount, request.Params.PageNumber, request.Params.PageSize);
        return Result<PaginatedList<BusRouteDto>>.Success(pagedList);
    }
}
