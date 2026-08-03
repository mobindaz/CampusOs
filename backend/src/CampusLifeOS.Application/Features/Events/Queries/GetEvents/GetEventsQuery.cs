using MediatR;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Domain.Models;
using CampusLifeOS.Application.Features.Events.DTOs;

namespace CampusLifeOS.Application.Features.Events.Queries.GetEvents;

public record GetEventsQuery(EventSearchParams Params) : IRequest<Result<PaginatedList<CampusEventDto>>>;
