using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Placement.DTOs;
using MediatR;

namespace CampusLifeOS.Application.Features.Placement.Commands.UpdateApplicationStatus;

public record UpdateApplicationStatusCommand(UpdateApplicationStatusDto Data) : IRequest<Result<PlacementApplicationDto>>;
