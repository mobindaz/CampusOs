using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Domain.Interfaces;
using MediatR;
using System.Threading;
using System.Threading.Tasks;

namespace CampusLifeOS.Application.Features.Placement.Commands.DeletePlacementDrive;

public class DeletePlacementDriveCommandHandler(IPlacementDriveRepository driveRepository, IUnitOfWork unitOfWork) : IRequestHandler<DeletePlacementDriveCommand, Result>
{
    public async Task<Result> Handle(DeletePlacementDriveCommand request, CancellationToken cancellationToken)
    {
        var deleted = await driveRepository.SoftDeleteAsync(request.Id, cancellationToken);
        if (!deleted) return Result.Failure("Drive not found or could not be deleted.");
        
        await unitOfWork.SaveChangesAsync(cancellationToken);
        return Result.Success();
    }
}
