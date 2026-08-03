using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Placement.DTOs;
using MediatR;

namespace CampusLifeOS.Application.Features.Placement.Commands.ApplyForPlacementDrive;

public record ApplyForPlacementDriveCommand(ApplyForDriveDto Data) : IRequest<Result<PlacementApplicationDto>>;
