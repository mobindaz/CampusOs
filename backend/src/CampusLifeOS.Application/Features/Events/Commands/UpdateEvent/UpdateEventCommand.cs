using System;
using MediatR;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Events.DTOs;

namespace CampusLifeOS.Application.Features.Events.Commands.UpdateEvent;

public record UpdateEventCommand(Guid Id, UpdateEventDto Data) : IRequest<Result<CampusEventDto>>;
