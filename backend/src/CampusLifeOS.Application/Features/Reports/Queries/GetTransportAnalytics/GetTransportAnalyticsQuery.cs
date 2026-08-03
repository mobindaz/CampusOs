namespace CampusLifeOS.Application.Features.Reports.Queries.GetTransportAnalytics;

using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Reports.DTOs;
using CampusLifeOS.Domain.Models;
using MediatR;

public record GetTransportAnalyticsQuery(AnalyticsSearchParams SearchParams) : IRequest<Result<TransportAnalyticsDto>>;
