using System;
using CampusLifeOS.Application.Common.Models;
using MediatR;

namespace CampusLifeOS.Application.Features.Notifications.Commands.MarkAsRead;

public record MarkAsReadCommand(Guid RecipientId) : IRequest<Result>;
