using System;
using CampusLifeOS.Application.Common.Models;
using MediatR;

namespace CampusLifeOS.Application.Features.Notifications.Commands.DeleteNotification;

public record DeleteNotificationCommand(Guid Id) : IRequest<Result>;
