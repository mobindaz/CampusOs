using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Transport.DTOs;
using CampusLifeOS.Domain.Models;
using MediatR;

namespace CampusLifeOS.Application.Features.Transport.Queries.GetBusPasses;

public record GetBusPassesQuery(BusPassSearchParams Params) : IRequest<Result<PaginatedList<BusPassDto>>>;
