using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Placement.DTOs;
using MediatR;

namespace CampusLifeOS.Application.Features.Placement.Commands.CreatePlacementDrive;

public record CreatePlacementDriveCommand(CreatePlacementDriveDto Data) : IRequest<Result<PlacementDriveDto>>;
