namespace CampusLifeOS.Application.Features.Reports.Queries.GetExecutiveDashboard;

using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Reports.DTOs;
using CampusLifeOS.Domain.Models;
using MediatR;

public record GetExecutiveDashboardQuery(AnalyticsSearchParams SearchParams) : IRequest<Result<ExecutiveDashboardDto>>;
