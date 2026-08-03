using System.Threading;
using System.Threading.Tasks;
using CampusLifeOS.Application.Common.Interfaces;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Domain.Interfaces;
using MediatR;

namespace CampusLifeOS.Application.Features.Notifications.Commands.ArchiveNotification;

public class ArchiveNotificationCommandHandler(
    INotificationRecipientRepository recipientRepository,
    IUnitOfWork unitOfWork) : IRequestHandler<ArchiveNotificationCommand, Result>
{
    public async Task<Result> Handle(ArchiveNotificationCommand request, CancellationToken cancellationToken)
    {
        var recipient = await recipientRepository.GetByIdAsync(request.RecipientId, cancellationToken);
        if (recipient == null) return Result.Failure(new[] { "Recipient record not found." });

        recipient.Archive();
        await recipientRepository.UpdateAsync(recipient, cancellationToken);
        await unitOfWork.SaveChangesAsync(cancellationToken);

        return Result.Success();
    }
}
