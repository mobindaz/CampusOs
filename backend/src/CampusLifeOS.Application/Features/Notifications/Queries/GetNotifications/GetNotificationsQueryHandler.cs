using System.Linq;
using System.Threading;
using System.Threading.Tasks;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Notifications.DTOs;
using CampusLifeOS.Domain.Interfaces;
using MediatR;

namespace CampusLifeOS.Application.Features.Notifications.Queries.GetNotifications;

public class GetNotificationsQueryHandler(INotificationRepository notificationRepository) : IRequestHandler<GetNotificationsQuery, Result<PaginatedList<NotificationDto>>>
{
    public async Task<Result<PaginatedList<NotificationDto>>> Handle(GetNotificationsQuery request, CancellationToken cancellationToken)
    {
        var (items, totalCount) = await notificationRepository.GetAllAsync(request.Params, cancellationToken);

        var dtos = items.Select(n => new NotificationDto(
            n.Id, n.Title, n.Message, n.NotificationType, n.NotificationType.ToString(),
            n.Priority, n.Priority.ToString(), n.Channel, n.Channel.ToString(),
            n.TargetType, n.TargetType.ToString(), n.TargetId, n.TargetName,
            n.SenderUserId, n.SenderName, n.ActionUrl, n.ScheduledAt, n.SentAt,
            n.ExpiresAt, n.IsBroadcast, n.IsExpired, n.Recipients.Count, n.CreatedAt
        )).ToList();

        var pagedList = new PaginatedList<NotificationDto>(dtos, totalCount, request.Params.PageNumber, request.Params.PageSize);
        return Result<PaginatedList<NotificationDto>>.Success(pagedList);
    }
}
