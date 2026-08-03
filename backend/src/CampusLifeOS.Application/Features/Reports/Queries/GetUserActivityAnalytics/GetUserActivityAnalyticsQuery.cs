namespace CampusLifeOS.Application.Features.Reports.Queries.GetUserActivityAnalytics;

using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Reports.DTOs;
using CampusLifeOS.Domain.Models;
using MediatR;

public record GetUserActivityAnalyticsQuery(AnalyticsSearchParams SearchParams) : IRequest<Result<UserActivityMetricsDto>>;
