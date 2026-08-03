using System;
using CampusLifeOS.Application.Common.Models;
using MediatR;

namespace CampusLifeOS.Application.Features.Notifications.Commands.ArchiveNotification;

public record ArchiveNotificationCommand(Guid RecipientId) : IRequest<Result>;
