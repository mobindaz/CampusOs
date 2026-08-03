using System;
using MediatR;
using CampusLifeOS.Application.Common.Models;

namespace CampusLifeOS.Application.Features.Events.Commands.CancelEvent;

public record CancelEventCommand(Guid Id) : IRequest<Result>;
