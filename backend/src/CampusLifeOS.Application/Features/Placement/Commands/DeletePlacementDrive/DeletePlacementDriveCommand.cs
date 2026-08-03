using CampusLifeOS.Application.Common.Models;
using MediatR;
using System;

namespace CampusLifeOS.Application.Features.Placement.Commands.DeletePlacementDrive;

public record DeletePlacementDriveCommand(Guid Id) : IRequest<Result>;
