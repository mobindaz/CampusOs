using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Notifications.DTOs;
using MediatR;

namespace CampusLifeOS.Application.Features.Notifications.Commands.CreateNotification;

public record CreateNotificationCommand(CreateNotificationDto Data) : IRequest<Result<NotificationDto>>;
