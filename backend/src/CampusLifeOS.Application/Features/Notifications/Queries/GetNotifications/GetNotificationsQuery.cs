using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Notifications.DTOs;
using CampusLifeOS.Domain.Models;
using MediatR;

namespace CampusLifeOS.Application.Features.Notifications.Queries.GetNotifications;

public record GetNotificationsQuery(NotificationSearchParams Params) : IRequest<Result<PaginatedList<NotificationDto>>>;
