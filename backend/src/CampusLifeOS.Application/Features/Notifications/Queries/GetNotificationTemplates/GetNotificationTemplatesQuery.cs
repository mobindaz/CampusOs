using System.Collections.Generic;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Notifications.DTOs;
using MediatR;

namespace CampusLifeOS.Application.Features.Notifications.Queries.GetNotificationTemplates;

public record GetNotificationTemplatesQuery() : IRequest<Result<IReadOnlyList<NotificationTemplateDto>>>;
