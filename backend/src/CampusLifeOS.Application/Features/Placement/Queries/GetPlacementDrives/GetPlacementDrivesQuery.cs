using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Placement.DTOs;
using CampusLifeOS.Domain.Models;
using MediatR;

namespace CampusLifeOS.Application.Features.Placement.Queries.GetPlacementDrives;

public record GetPlacementDrivesQuery(PlacementDriveSearchParams SearchParams) : IRequest<Result<PaginatedList<PlacementDriveDto>>>;
