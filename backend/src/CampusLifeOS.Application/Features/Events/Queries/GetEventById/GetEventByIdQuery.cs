using System;
using MediatR;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Events.DTOs;

namespace CampusLifeOS.Application.Features.Events.Queries.GetEventById;

public record GetEventByIdQuery(Guid Id) : IRequest<Result<CampusEventDto>>;
