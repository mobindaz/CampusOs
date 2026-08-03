using System.Linq;
using System.Threading;
using System.Threading.Tasks;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Notifications.DTOs;
using CampusLifeOS.Domain.Interfaces;
using MediatR;

namespace CampusLifeOS.Application.Features.Notifications.Queries.GetUserNotifications;

public class GetUserNotificationsQueryHandler(INotificationRecipientRepository recipientRepository) : IRequestHandler<GetUserNotificationsQuery, Result<PaginatedList<NotificationRecipientDto>>>
{
    public async Task<Result<PaginatedList<NotificationRecipientDto>>> Handle(GetUserNotificationsQuery request, CancellationToken cancellationToken)
    {
        var (items, totalCount) = await recipientRepository.GetByUserIdAsync(request.UserId, request.Params, cancellationToken);

        var dtos = items.Select(r => new NotificationRecipientDto(
            r.Id, r.NotificationId, r.Notification?.Title ?? string.Empty, r.Notification?.Message ?? string.Empty,
            r.Notification?.NotificationType ?? default, r.Notification?.NotificationType.ToString() ?? string.Empty,
            r.Notification?.Priority ?? default, r.Notification?.Priority.ToString() ?? string.Empty,
            r.Notification?.ActionUrl, r.UserId, r.UserName, r.UserEmail,
            r.IsRead, r.ReadAt, r.IsArchived, r.ArchivedAt, r.IsDismissed, r.DismissedAt, r.CreatedAt
        )).ToList();

        var pagedList = new PaginatedList<NotificationRecipientDto>(dtos, totalCount, request.Params.PageNumber, request.Params.PageSize);
        return Result<PaginatedList<NotificationRecipientDto>>.Success(pagedList);
    }
}
