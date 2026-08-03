using System;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Notifications.DTOs;
using MediatR;

namespace CampusLifeOS.Application.Features.Notifications.Queries.GetNotificationById;

public record GetNotificationByIdQuery(Guid Id) : IRequest<Result<NotificationDto>>;
