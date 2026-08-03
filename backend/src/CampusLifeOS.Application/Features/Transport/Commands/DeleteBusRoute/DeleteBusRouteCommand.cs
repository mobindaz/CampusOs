using System;
using CampusLifeOS.Application.Common.Models;
using MediatR;

namespace CampusLifeOS.Application.Features.Transport.Commands.DeleteBusRoute;

public record DeleteBusRouteCommand(Guid Id) : IRequest<Result>;
