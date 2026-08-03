using System.Collections.Generic;
using MediatR;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Events.DTOs;

namespace CampusLifeOS.Application.Features.Events.Queries.GetUpcomingEvents;

public record GetUpcomingEventsQuery(int Count = 10) : IRequest<Result<IReadOnlyList<CampusEventDto>>>;
