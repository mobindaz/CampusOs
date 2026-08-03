using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Transport.DTOs;
using MediatR;

namespace CampusLifeOS.Application.Features.Transport.Commands.CreateBusRoute;

public record CreateBusRouteCommand(CreateBusRouteDto Data) : IRequest<Result<BusRouteDto>>;
