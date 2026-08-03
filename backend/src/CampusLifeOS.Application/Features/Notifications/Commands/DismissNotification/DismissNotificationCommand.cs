using System;
using CampusLifeOS.Application.Common.Models;
using MediatR;

namespace CampusLifeOS.Application.Features.Notifications.Commands.DismissNotification;

public record DismissNotificationCommand(Guid RecipientId) : IRequest<Result>;
