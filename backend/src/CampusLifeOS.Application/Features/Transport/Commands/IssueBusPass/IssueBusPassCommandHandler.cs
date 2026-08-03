using System;
using System.Threading;
using System.Threading.Tasks;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Transport.DTOs;
using CampusLifeOS.Domain.Entities.Transport;
using CampusLifeOS.Domain.Interfaces;
using MediatR;

namespace CampusLifeOS.Application.Features.Transport.Commands.IssueBusPass;

public class IssueBusPassCommandHandler : IRequestHandler<IssueBusPassCommand, Result<BusPassDto>>
{
    private readonly IBusPassRepository _passRepository;
    private readonly IBusRouteRepository _routeRepository;
    private readonly IUnitOfWork _unitOfWork;

    public IssueBusPassCommandHandler(IBusPassRepository passRepository, IBusRouteRepository routeRepository, IUnitOfWork unitOfWork)
    {
        _passRepository = passRepository;
        _routeRepository = routeRepository;
        _unitOfWork = unitOfWork;
    }

    public async Task<Result<BusPassDto>> Handle(IssueBusPassCommand request, CancellationToken cancellationToken)
    {
        var route = await _routeRepository.GetByIdAsync(request.Data.BusRouteId, cancellationToken);
        if (route == null)
        {
            return Result<BusPassDto>.Failure(new Error("NotFound", "Bus route not found."));
        }

        if (route.AvailableSeats <= 0)
        {
            return Result<BusPassDto>.Failure(new Error("Validation", "No available seats on this route."));
        }

        var passNumber = await _passRepository.GetNextPassNumberAsync(DateTime.UtcNow.Year, cancellationToken);

        var pass = BusPass.Create(
            passNumber,
            request.Data.StudentId,
            request.Data.StudentEnrollmentNumber,
            request.Data.StudentName,
            request.Data.StudentEmail,
            request.Data.StudentDepartment,
            request.Data.BusRouteId,
            route.RouteName,
            request.Data.StopName,
            request.Data.ValidFrom,
            request.Data.ValidTo,
            request.Data.AmountPaid,
            "Paid",
            request.Data.SeatNumber);

        route.DecrementAvailableSeats();
        await _routeRepository.UpdateAsync(route, cancellationToken);
        await _passRepository.AddAsync(pass, cancellationToken);
        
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
