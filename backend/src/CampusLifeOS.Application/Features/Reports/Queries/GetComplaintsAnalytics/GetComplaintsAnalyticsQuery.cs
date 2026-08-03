namespace CampusLifeOS.Application.Features.Reports.Queries.GetComplaintsAnalytics;

using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Reports.DTOs;
using CampusLifeOS.Domain.Models;
using MediatR;

public record GetComplaintsAnalyticsQuery(AnalyticsSearchParams SearchParams) : IRequest<Result<ComplaintsAnalyticsDto>>;
