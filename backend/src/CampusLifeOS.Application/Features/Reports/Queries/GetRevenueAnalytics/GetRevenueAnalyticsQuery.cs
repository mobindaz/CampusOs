namespace CampusLifeOS.Application.Features.Reports.Queries.GetRevenueAnalytics;

using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Reports.DTOs;
using CampusLifeOS.Domain.Models;
using MediatR;

public record GetRevenueAnalyticsQuery(AnalyticsSearchParams SearchParams) : IRequest<Result<RevenueAnalyticsDto>>;
