using System;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Notifications.DTOs;
using MediatR;

namespace CampusLifeOS.Application.Features.Notifications.Commands.UpdateTemplate;

public record UpdateNotificationTemplateCommand(Guid Id, UpdateNotificationTemplateDto Data) : IRequest<Result<NotificationTemplateDto>>;
