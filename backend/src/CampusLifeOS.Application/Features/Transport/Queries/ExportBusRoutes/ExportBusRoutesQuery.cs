using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Domain.Models;
using MediatR;

namespace CampusLifeOS.Application.Features.Transport.Queries.ExportBusRoutes;

public record ExportBusRoutesQuery(string Format, BusRouteSearchParams Params) : IRequest<Result<byte[]>>;
