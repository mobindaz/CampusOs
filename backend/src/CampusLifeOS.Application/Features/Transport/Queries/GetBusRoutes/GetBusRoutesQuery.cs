using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Transport.DTOs;
using CampusLifeOS.Domain.Models;
using MediatR;

namespace CampusLifeOS.Application.Features.Transport.Queries.GetBusRoutes;

public record GetBusRoutesQuery(BusRouteSearchParams Params) : IRequest<Result<PaginatedList<BusRouteDto>>>;
