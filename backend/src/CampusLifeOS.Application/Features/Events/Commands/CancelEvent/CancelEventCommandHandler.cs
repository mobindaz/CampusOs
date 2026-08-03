using System.Threading;
using System.Threading.Tasks;
using MediatR;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Domain.Interfaces;

namespace CampusLifeOS.Application.Features.Events.Commands.CancelEvent;

public class CancelEventCommandHandler(ICampusEventRepository repository) : IRequestHandler<CancelEventCommand, Result>
{
    public async Task<Result> Handle(CancelEventCommand request, CancellationToken cancellationToken)
    {
        var e = await repository.GetByIdAsync(request.Id, cancellationToken);
        if (e == null) return Result.Failure("Event not found.");

        e.Cancel();
        await repository.UpdateAsync(e, cancellationToken);
        return Result.Success();
    }
}
