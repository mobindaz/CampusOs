using System.Threading;
using System.Threading.Tasks;
using CampusLifeOS.Application.Common.Interfaces;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Domain.Interfaces;
using MediatR;

namespace CampusLifeOS.Application.Features.Notifications.Commands.MarkAllAsRead;

public class MarkAllAsReadCommandHandler(
    INotificationRecipientRepository recipientRepository,
    IUnitOfWork unitOfWork) : IRequestHandler<MarkAllAsReadCommand, Result<int>>
{
    public async Task<Result<int>> Handle(MarkAllAsReadCommand request, CancellationToken cancellationToken)
    {
        var count = await recipientRepository.MarkAllAsReadByUserAsync(request.UserId, cancellationToken);
        await unitOfWork.SaveChangesAsync(cancellationToken);

        return Result<int>.Success(count);
    }
}
