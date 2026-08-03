using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Placement.DTOs;
using MediatR;
using System;

namespace CampusLifeOS.Application.Features.Placement.Commands.UpdatePlacementDrive;

public record UpdatePlacementDriveCommand(Guid Id, UpdatePlacementDriveDto Data) : IRequest<Result<PlacementDriveDto>>;
