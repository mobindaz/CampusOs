namespace CampusLifeOS.Application.Features.Reports.Queries.GetPlacementAnalytics;

using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Reports.DTOs;
using CampusLifeOS.Domain.Models;
using MediatR;

public record GetPlacementAnalyticsQuery(AnalyticsSearchParams SearchParams) : IRequest<Result<PlacementAnalyticsDto>>;
