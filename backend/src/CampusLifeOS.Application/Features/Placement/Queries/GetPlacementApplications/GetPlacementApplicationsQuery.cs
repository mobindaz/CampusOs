using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Placement.DTOs;
using CampusLifeOS.Domain.Models;
using MediatR;

namespace CampusLifeOS.Application.Features.Placement.Queries.GetPlacementApplications;

public record GetPlacementApplicationsQuery(ApplicationSearchParams SearchParams) : IRequest<Result<PaginatedList<PlacementApplicationDto>>>;
