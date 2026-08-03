using System.Threading;
using System.Threading.Tasks;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Domain.Interfaces;
using MediatR;

namespace CampusLifeOS.Application.Features.Transport.Commands.DeleteBusRoute;

public class DeleteBusRouteCommandHandler : IRequestHandler<DeleteBusRouteCommand, Result>
{
    private readonly IBusRouteRepository _repository;
    private readonly IUnitOfWork _unitOfWork;

    public DeleteBusRouteCommandHandler(IBusRouteRepository repository, IUnitOfWork unitOfWork)
    {
        _repository = repository;
        _unitOfWork = unitOfWork;
    }

    public async Task<Result> Handle(DeleteBusRouteCommand request, CancellationToken cancellationToken)
    {
        var deleted = await _repository.SoftDeleteAsync(request.Id, cancellationToken);
        if (!deleted)
        {
            return Result.Failure(new Error("NotFound", "Bus route not found."));
        }

        await _unitOfWork.SaveChangesAsync(cancellationToken);
        return Result.Success();
    }
}
