using System.Threading;
using System.Threading.Tasks;
using CampusLifeOS.Application.Common.Interfaces;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Domain.Interfaces;
using MediatR;

namespace CampusLifeOS.Application.Features.Fees.Commands.DeleteFeeStructure;

public class DeleteFeeStructureCommandHandler(IFeeStructureRepository repository, IUnitOfWork unitOfWork) : IRequestHandler<DeleteFeeStructureCommand, Result>
{
    public async Task<Result> Handle(DeleteFeeStructureCommand request, CancellationToken cancellationToken)
    {
        var deleted = await repository.DeleteAsync(request.Id, cancellationToken);
        if (!deleted) return Result.Failure("FeeStructure not found");

        await unitOfWork.SaveChangesAsync(cancellationToken);
        return Result.Success();
    }
}
