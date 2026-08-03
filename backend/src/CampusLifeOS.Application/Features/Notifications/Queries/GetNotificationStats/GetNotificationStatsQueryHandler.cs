using System.Threading;
using System.Threading.Tasks;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Notifications.DTOs;
using CampusLifeOS.Domain.Interfaces;
using MediatR;

namespace CampusLifeOS.Application.Features.Notifications.Queries.GetNotificationStats;

public class GetNotificationStatsQueryHandler(INotificationRepository notificationRepository) : IRequestHandler<GetNotificationStatsQuery, Result<NotificationStatsDto>>
{
    public async Task<Result<NotificationStatsDto>> Handle(GetNotificationStatsQuery request, CancellationToken cancellationToken)
    {
        var stats = await notificationRepository.GetStatsAsync(cancellationToken);
        
        var dto = new NotificationStatsDto(
            stats.TotalNotifications,
            stats.TotalSentToday,
            stats.TotalUnreadGlobal,
            stats.TotalBroadcasts,
            stats.ChannelDistribution,
            stats.PriorityDistribution
        );

        return Result<NotificationStatsDto>.Success(dto);
    }
}
