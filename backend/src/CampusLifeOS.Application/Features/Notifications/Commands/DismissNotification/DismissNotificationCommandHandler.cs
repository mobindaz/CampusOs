using System.Threading;
using System.Threading.Tasks;
using CampusLifeOS.Application.Common.Interfaces;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Domain.Interfaces;
using MediatR;

namespace CampusLifeOS.Application.Features.Notifications.Commands.DismissNotification;

public class DismissNotificationCommandHandler(
    INotificationRecipientRepository recipientRepository,
    IUnitOfWork unitOfWork) : IRequestHandler<DismissNotificationCommand, Result>
{
    public async Task<Result> Handle(DismissNotificationCommand request, CancellationToken cancellationToken)
    {
        var recipient = await recipientRepository.GetByIdAsync(request.RecipientId, cancellationToken);
        if (recipient == null) return Result.Failure(new[] { "Recipient record not found." });

        recipient.Dismiss();
        await recipientRepository.UpdateAsync(recipient, cancellationToken);
        await unitOfWork.SaveChangesAsync(cancellationToken);

        return Result.Success();
    }
}
