using System.Linq;
using System.Threading;
using System.Threading.Tasks;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Transport.DTOs;
using CampusLifeOS.Domain.Interfaces;
using MediatR;

namespace CampusLifeOS.Application.Features.Transport.Commands.UpdateBusRoute;

public class UpdateBusRouteCommandHandler : IRequestHandler<UpdateBusRouteCommand, Result<BusRouteDto>>
{
    private readonly IBusRouteRepository _repository;
    private readonly IUnitOfWork _unitOfWork;

    public UpdateBusRouteCommandHandler(IBusRouteRepository repository, IUnitOfWork unitOfWork)
    {
        _repository = repository;
        _unitOfWork = unitOfWork;
    }

    public async Task<Result<BusRouteDto>> Handle(UpdateBusRouteCommand request, CancellationToken cancellationToken)
    {
        var route = await _repository.GetByIdAsync(request.Id, cancellationToken, true);
        if (route == null)
        {
            return Result<BusRouteDto>.Failure(new Error("NotFound", "Bus route not found."));
        }

        route.Update(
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
            request.Data.DriverPhone,
            request.Data.Status);

        await _repository.UpdateAsync(route, cancellationToken);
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
            route.Passes.Count(p => p.Status == Domain.Enumerations.PassStatus.Active),
            route.CreatedAt);

        return Result<BusRouteDto>.Success(dto);
    }
}
