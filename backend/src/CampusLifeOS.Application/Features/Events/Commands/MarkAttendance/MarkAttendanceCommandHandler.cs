using System.Threading;
using System.Threading.Tasks;
using MediatR;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Domain.Interfaces;

namespace CampusLifeOS.Application.Features.Events.Commands.MarkAttendance;

public class MarkAttendanceCommandHandler(IEventRegistrationRepository repository) : IRequestHandler<MarkAttendanceCommand, Result>
{
    public async Task<Result> Handle(MarkAttendanceCommand request, CancellationToken cancellationToken)
    {
        var reg = await repository.GetByIdAsync(request.RegistrationId, cancellationToken);
        if (reg == null) return Result.Failure("Registration not found.");

        reg.MarkAttended();
        await repository.UpdateAsync(reg, cancellationToken);
        return Result.Success();
    }
}
