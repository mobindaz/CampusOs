using System;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Notifications.DTOs;
using CampusLifeOS.Domain.Models;
using MediatR;

namespace CampusLifeOS.Application.Features.Notifications.Queries.GetUserNotifications;

public record GetUserNotificationsQuery(Guid UserId, NotificationRecipientSearchParams Params) : IRequest<Result<PaginatedList<NotificationRecipientDto>>>;
