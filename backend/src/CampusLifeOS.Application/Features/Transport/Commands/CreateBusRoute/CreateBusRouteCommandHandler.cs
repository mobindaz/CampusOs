using System.Linq;
using System.Threading;
using System.Threading.Tasks;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Transport.DTOs;
using CampusLifeOS.Domain.Entities.Transport;
using CampusLifeOS.Domain.Interfaces;
using MediatR;

namespace CampusLifeOS.Application.Features.Transport.Commands.CreateBusRoute;

public class CreateBusRouteCommandHandler : IRequestHandler<CreateBusRouteCommand, Result<BusRouteDto>>
{
    private readonly IBusRouteRepository _repository;
    private readonly IUnitOfWork _unitOfWork;

    public CreateBusRouteCommandHandler(IBusRouteRepository repository, IUnitOfWork unitOfWork)
    {
        _repository = repository;
        _unitOfWork = unitOfWork;
    }

    public async Task<Result<BusRouteDto>> Handle(CreateBusRouteCommand request, CancellationToken cancellationToken)
    {
        var route = BusRoute.Create(
            request.Data.RouteName,
            request.Data.RouteNumber,
            request.Data.StartPoint,
            request.Data.EndPoint,
            request.Data.Stops,
            request.Data.DistanceKm,
            request.Data.MonthlyFee,
            request.Data.MorningPickUpTime,
            request.Data.EveningDropTime,
            request.Data.TotalSeats,
            request.Data.AssignedVehicleNumber,
            request.Data.DriverName,
            request.Data.DriverPhone);

        await _repository.AddAsync(route, cancellationToken);
        await _unitOfWork.SaveChangesAsync(cancellationToken);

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
            0,
            route.CreatedAt);

        return Result<BusRouteDto>.Success(dto);
    }
}
