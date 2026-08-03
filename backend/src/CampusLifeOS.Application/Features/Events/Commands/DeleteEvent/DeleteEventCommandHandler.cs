using System.Threading;
using System.Threading.Tasks;
using MediatR;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Domain.Interfaces;

namespace CampusLifeOS.Application.Features.Events.Commands.DeleteEvent;

public class DeleteEventCommandHandler(ICampusEventRepository repository) : IRequestHandler<DeleteEventCommand, Result>
{
    public async Task<Result> Handle(DeleteEventCommand request, CancellationToken cancellationToken)
    {
        var success = await repository.SoftDeleteAsync(request.Id, cancellationToken);
        return success ? Result.Success() : Result.Failure("Event not found or already deleted.");
    }
}
