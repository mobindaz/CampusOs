using System.Threading;
using System.Threading.Tasks;
using CampusLifeOS.Application.Common.Interfaces;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Domain.Interfaces;
using MediatR;

namespace CampusLifeOS.Application.Features.Notifications.Commands.DeleteNotification;

public class DeleteNotificationCommandHandler(
    INotificationRepository notificationRepository,
    IUnitOfWork unitOfWork) : IRequestHandler<DeleteNotificationCommand, Result>
{
    public async Task<Result> Handle(DeleteNotificationCommand request, CancellationToken cancellationToken)
    {
        var result = await notificationRepository.SoftDeleteAsync(request.Id, cancellationToken);
        if (!result) return Result.Failure(new[] { "Notification not found." });

        await unitOfWork.SaveChangesAsync(cancellationToken);
        return Result.Success();
    }
}
