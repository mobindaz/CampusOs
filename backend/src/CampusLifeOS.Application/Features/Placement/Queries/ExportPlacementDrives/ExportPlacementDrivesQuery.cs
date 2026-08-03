using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Domain.Models;
using MediatR;

namespace CampusLifeOS.Application.Features.Placement.Queries.ExportPlacementDrives;

public record ExportPlacementDrivesQuery(string Format, PlacementDriveSearchParams SearchParams) : IRequest<Result<byte[]>>;
