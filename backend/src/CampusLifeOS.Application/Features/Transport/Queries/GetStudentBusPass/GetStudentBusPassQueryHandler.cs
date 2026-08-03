using System.Threading;
using System.Threading.Tasks;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Transport.DTOs;
using CampusLifeOS.Domain.Interfaces;
using MediatR;

namespace CampusLifeOS.Application.Features.Transport.Queries.GetStudentBusPass;

public class GetStudentBusPassQueryHandler : IRequestHandler<GetStudentBusPassQuery, Result<BusPassDto>>
{
    private readonly IBusPassRepository _repository;

    public GetStudentBusPassQueryHandler(IBusPassRepository repository)
    {
        _repository = repository;
    }

    public async Task<Result<BusPassDto>> Handle(GetStudentBusPassQuery request, CancellationToken cancellationToken)
    {
        var pass = await _repository.GetByStudentIdAsync(request.StudentId, cancellationToken);
        if (pass == null)
        {
            return Result<BusPassDto>.Failure(new Error("NotFound", "No bus pass found for this student."));
        }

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
