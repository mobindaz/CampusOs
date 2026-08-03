using System;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Transport.DTOs;
using MediatR;

namespace CampusLifeOS.Application.Features.Transport.Queries.GetBusRouteById;

public record GetBusRouteByIdQuery(Guid Id) : IRequest<Result<BusRouteDto>>;
