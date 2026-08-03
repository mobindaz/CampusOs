using System.Threading;
using System.Threading.Tasks;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Notifications.DTOs;
using CampusLifeOS.Domain.Interfaces;
using MediatR;

namespace CampusLifeOS.Application.Features.Notifications.Queries.GetNotificationById;

public class GetNotificationByIdQueryHandler(INotificationRepository notificationRepository) : IRequestHandler<GetNotificationByIdQuery, Result<NotificationDto>>
{
    public async Task<Result<NotificationDto>> Handle(GetNotificationByIdQuery request, CancellationToken cancellationToken)
    {
        var notification = await notificationRepository.GetByIdAsync(request.Id, cancellationToken, includeRecipients: true);
        if (notification == null) return Result<NotificationDto>.Failure(new[] { "Notification not found." });

        var dto = new NotificationDto(
            notification.Id, notification.Title, notification.Message, notification.NotificationType, notification.NotificationType.ToString(),
            notification.Priority, notification.Priority.ToString(), notification.Channel, notification.Channel.ToString(),
            notification.TargetType, notification.TargetType.ToString(), notification.TargetId, notification.TargetName,
            notification.SenderUserId, notification.SenderName, notification.ActionUrl, notification.ScheduledAt, notification.SentAt,
            notification.ExpiresAt, notification.IsBroadcast, notification.IsExpired, notification.Recipients.Count, notification.CreatedAt
        );

        return Result<NotificationDto>.Success(dto);
    }
}
