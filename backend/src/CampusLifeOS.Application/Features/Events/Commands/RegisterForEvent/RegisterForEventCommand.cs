using MediatR;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Events.DTOs;

namespace CampusLifeOS.Application.Features.Events.Commands.RegisterForEvent;

public record RegisterForEventCommand(RegisterForEventDto Data) : IRequest<Result<EventRegistrationDto>>;
