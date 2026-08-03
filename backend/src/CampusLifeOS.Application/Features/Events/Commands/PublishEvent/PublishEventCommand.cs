using System;
using MediatR;
using CampusLifeOS.Application.Common.Models;

namespace CampusLifeOS.Application.Features.Events.Commands.PublishEvent;

public record PublishEventCommand(Guid Id) : IRequest<Result>;
