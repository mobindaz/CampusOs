using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Notifications.DTOs;
using MediatR;

namespace CampusLifeOS.Application.Features.Notifications.Commands.CreateTemplate;

public record CreateNotificationTemplateCommand(CreateNotificationTemplateDto Data) : IRequest<Result<NotificationTemplateDto>>;
