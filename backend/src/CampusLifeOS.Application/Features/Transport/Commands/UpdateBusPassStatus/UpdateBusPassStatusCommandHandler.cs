using System.Threading;
using System.Threading.Tasks;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Transport.DTOs;
using CampusLifeOS.Domain.Enumerations;
using CampusLifeOS.Domain.Interfaces;
using MediatR;

namespace CampusLifeOS.Application.Features.Transport.Commands.UpdateBusPassStatus;

public class UpdateBusPassStatusCommandHandler : IRequestHandler<UpdateBusPassStatusCommand, Result<BusPassDto>>
{
    private readonly IBusPassRepository _passRepository;
    private readonly IBusRouteRepository _routeRepository;
    private readonly IUnitOfWork _unitOfWork;

    public UpdateBusPassStatusCommandHandler(IBusPassRepository passRepository, IBusRouteRepository routeRepository, IUnitOfWork unitOfWork)
    {
        _passRepository = passRepository;
        _routeRepository = routeRepository;
        _unitOfWork = unitOfWork;
    }

    public async Task<Result<BusPassDto>> Handle(UpdateBusPassStatusCommand request, CancellationToken cancellationToken)
    {
        var pass = await _passRepository.GetByIdAsync(request.Data.PassId, cancellationToken);
        if (pass == null)
        {
            return Result<BusPassDto>.Failure(new Error("NotFound", "Bus pass not found."));
        }

        var oldStatus = pass.Status;
        pass.UpdateStatus(request.Data.Status);

        if (oldStatus == PassStatus.Active && pass.Status != PassStatus.Active)
        {
            var route = await _routeRepository.GetByIdAsync(pass.BusRouteId, cancellationToken);
            if (route != null)
            {
                route.IncrementAvailableSeats();
                await _routeRepository.UpdateAsync(route, cancellationToken);
            }
        }
        else if (oldStatus != PassStatus.Active && pass.Status == PassStatus.Active)
        {
            var route = await _routeRepository.GetByIdAsync(pass.BusRouteId, cancellationToken);
            if (route != null)
            {
                route.DecrementAvailableSeats();
                await _routeRepository.UpdateAsync(route, cancellationToken);
            }
        }

        await _passRepository.UpdateAsync(pass, cancellationToken);
        await _unitOfWork.SaveChangesAsync(cancellationToken);

        var dto = new BusPassDto(
            pass.Id,
            pass.PassNumber,
            pass.StudentId,
            pass.StudentEnrollmentNumber,
            pass.StudentName,
            pass.StudentEmail,
            pass.StudentDepartment,
            pass.BusRouteId,
            pass.RouteName,
            pass.StopName,
            pass.ValidFrom,
            pass.ValidTo,
            pass.AmountPaid,
            pass.FeeStatus,
            pass.Status,
            pass.Status.ToString(),
            pass.SeatNumber,
            pass.CreatedAt);

        return Result<BusPassDto>.Success(dto);
    }
}
