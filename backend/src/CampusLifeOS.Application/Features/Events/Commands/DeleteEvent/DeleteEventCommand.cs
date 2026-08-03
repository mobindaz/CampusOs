using System;
using MediatR;
using CampusLifeOS.Application.Common.Models;

namespace CampusLifeOS.Application.Features.Events.Commands.DeleteEvent;

public record DeleteEventCommand(Guid Id) : IRequest<Result>;
