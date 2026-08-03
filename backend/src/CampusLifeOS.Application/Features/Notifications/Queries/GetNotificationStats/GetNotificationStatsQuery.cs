using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Notifications.DTOs;
using MediatR;

namespace CampusLifeOS.Application.Features.Notifications.Queries.GetNotificationStats;

public record GetNotificationStatsQuery() : IRequest<Result<NotificationStatsDto>>;
