using System.Threading;
using System.Threading.Tasks;
using CampusLifeOS.Application.Common.Interfaces;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Domain.Interfaces;
using MediatR;
using System.Linq;

namespace CampusLifeOS.Application.Features.Marketplace.Commands.DeleteMarketplaceItem;

public class DeleteMarketplaceItemCommandHandler : IRequestHandler<DeleteMarketplaceItemCommand, Result>
{
    private readonly IMarketplaceItemRepository _repository;
    private readonly IUnitOfWork _unitOfWork;
    private readonly ICurrentUserService _currentUserService;

    public DeleteMarketplaceItemCommandHandler(IMarketplaceItemRepository repository, IUnitOfWork unitOfWork, ICurrentUserService currentUserService)
    {
        _repository = repository;
        _unitOfWork = unitOfWork;
        _currentUserService = currentUserService;
    }

    public async Task<Result> Handle(DeleteMarketplaceItemCommand request, CancellationToken cancellationToken)
    {
        var item = await _repository.GetByIdAsync(request.Id, cancellationToken);
        if (item == null)
            return Result.Failure("Item not found");

        if (item.SellerId != _currentUserService.UserId && !_currentUserService.Roles.Contains("Admin"))
            return Result.Failure("Unauthorized to delete this item");

        var deleted = await _repository.SoftDeleteAsync(request.Id, cancellationToken);
        if (!deleted)
            return Result.Failure("Failed to delete item");

        await _unitOfWork.SaveChangesAsync(cancellationToken);

        return Result.Success();
    }
}
