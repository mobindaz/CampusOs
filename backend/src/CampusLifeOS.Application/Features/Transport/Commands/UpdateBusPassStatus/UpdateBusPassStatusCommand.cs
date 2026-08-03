using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Transport.DTOs;
using MediatR;

namespace CampusLifeOS.Application.Features.Transport.Commands.UpdateBusPassStatus;

public record UpdateBusPassStatusCommand(UpdateBusPassStatusDto Data) : IRequest<Result<BusPassDto>>;
