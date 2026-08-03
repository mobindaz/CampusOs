using System.Threading;
using System.Threading.Tasks;
using MediatR;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Domain.Interfaces;

namespace CampusLifeOS.Application.Features.Events.Commands.PublishEvent;

public class PublishEventCommandHandler(ICampusEventRepository repository) : IRequestHandler<PublishEventCommand, Result>
{
    public async Task<Result> Handle(PublishEventCommand request, CancellationToken cancellationToken)
    {
        var e = await repository.GetByIdAsync(request.Id, cancellationToken);
        if (e == null) return Result.Failure("Event not found.");

        e.Publish();
        await repository.UpdateAsync(e, cancellationToken);
        return Result.Success();
    }
}
