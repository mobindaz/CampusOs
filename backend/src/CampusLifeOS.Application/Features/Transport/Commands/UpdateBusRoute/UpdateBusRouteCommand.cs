using System;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Transport.DTOs;
using MediatR;

namespace CampusLifeOS.Application.Features.Transport.Commands.UpdateBusRoute;

public record UpdateBusRouteCommand(Guid Id, UpdateBusRouteDto Data) : IRequest<Result<BusRouteDto>>;
