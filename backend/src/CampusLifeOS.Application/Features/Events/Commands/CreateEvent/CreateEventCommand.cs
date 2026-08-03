using MediatR;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Events.DTOs;

namespace CampusLifeOS.Application.Features.Events.Commands.CreateEvent;

public record CreateEventCommand(CreateEventDto Data) : IRequest<Result<CampusEventDto>>;
