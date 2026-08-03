using System.Threading;
using System.Threading.Tasks;
using CampusLifeOS.Application.Common.Interfaces;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Notifications.DTOs;
using CampusLifeOS.Domain.Entities.Notifications;
using CampusLifeOS.Domain.Interfaces;
using MediatR;

namespace CampusLifeOS.Application.Features.Notifications.Commands.CreateNotification;

public class CreateNotificationCommandHandler(
    INotificationRepository notificationRepository,
    IUnitOfWork unitOfWork,
    ICurrentUserService currentUserService) : IRequestHandler<CreateNotificationCommand, Result<NotificationDto>>
{
    public async Task<Result<NotificationDto>> Handle(CreateNotificationCommand request, CancellationToken cancellationToken)
    {
        var data = request.Data;
        var userId = currentUserService.UserId;
        var userName = currentUserService.UserName ?? "System";

        var notification = Notification.Create(
            data.Title,
            data.Message,
            data.NotificationType,
            data.Priority,
            data.Channel,
            data.TargetType,
            userId,
            userName,
            data.TargetId,
            data.TargetName,
            data.ActionUrl,
            data.ScheduledAt,
            data.ExpiresAt,
            data.Metadata
        );

        if (!data.ScheduledAt.HasValue)
        {
            notification.MarkAsSent();
        }

        await notificationRepository.AddAsync(notification, cancellationToken);
        await unitOfWork.SaveChangesAsync(cancellationToken);

        var dto = new NotificationDto(
            notification.Id,
            notification.Title,
            notification.Message,
            notification.NotificationType,
            notification.NotificationType.ToString(),
            notification.Priority,
            notification.Priority.ToString(),
            notification.Channel,
            notification.Channel.ToString(),
            notification.TargetType,
            notification.TargetType.ToString(),
            notification.TargetId,
            notification.TargetName,
            notification.SenderUserId,
            notification.SenderName,
            notification.ActionUrl,
            notification.ScheduledAt,
            notification.SentAt,
            notification.ExpiresAt,
            notification.IsBroadcast,
            notification.IsExpired,
            notification.Recipients.Count,
            notification.CreatedAt
        );

        return Result<NotificationDto>.Success(dto);
    }
}
