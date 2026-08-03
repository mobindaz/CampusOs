using System.Linq;
using System.Threading;
using System.Threading.Tasks;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Transport.DTOs;
using CampusLifeOS.Domain.Interfaces;
using MediatR;

namespace CampusLifeOS.Application.Features.Transport.Queries.GetBusPasses;

public class GetBusPassesQueryHandler : IRequestHandler<GetBusPassesQuery, Result<PaginatedList<BusPassDto>>>
{
    private readonly IBusPassRepository _repository;

    public GetBusPassesQueryHandler(IBusPassRepository repository)
    {
        _repository = repository;
    }

    public async Task<Result<PaginatedList<BusPassDto>>> Handle(GetBusPassesQuery request, CancellationToken cancellationToken)
    {
        var (items, totalCount) = await _repository.GetAllAsync(request.Params, cancellationToken);

        var dtos = items.Select(pass => new BusPassDto(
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
            pass.CreatedAt)).ToList();

        var pagedList = new PaginatedList<BusPassDto>(dtos, totalCount, request.Params.PageNumber, request.Params.PageSize);
        return Result<PaginatedList<BusPassDto>>.Success(pagedList);
    }
}
