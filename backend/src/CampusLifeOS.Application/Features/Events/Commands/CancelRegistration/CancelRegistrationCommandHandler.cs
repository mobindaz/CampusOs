using System.Threading;
using System.Threading.Tasks;
using MediatR;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Domain.Interfaces;

namespace CampusLifeOS.Application.Features.Events.Commands.CancelRegistration;

public class CancelRegistrationCommandHandler(IEventRegistrationRepository registrationRepository, ICampusEventRepository eventRepository) : IRequestHandler<CancelRegistrationCommand, Result>
{
    public async Task<Result> Handle(CancelRegistrationCommand request, CancellationToken cancellationToken)
    {
        var reg = await registrationRepository.GetByIdAsync(request.RegistrationId, cancellationToken);
        if (reg == null) return Result.Failure("Registration not found.");

        reg.Cancel(request.Reason);
        await registrationRepository.UpdateAsync(reg, cancellationToken);

        var e = await eventRepository.GetByIdAsync(reg.EventId, cancellationToken);
        if (e != null)
        {
            e.DecrementRegistrations();
            await eventRepository.UpdateAsync(e, cancellationToken);
        }

        return Result.Success();
    }
}
