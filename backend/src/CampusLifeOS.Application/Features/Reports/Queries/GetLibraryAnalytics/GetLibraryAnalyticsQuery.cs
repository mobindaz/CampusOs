namespace CampusLifeOS.Application.Features.Reports.Queries.GetLibraryAnalytics;

using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Reports.DTOs;
using CampusLifeOS.Domain.Models;
using MediatR;

public record GetLibraryAnalyticsQuery(AnalyticsSearchParams SearchParams) : IRequest<Result<LibraryAnalyticsDto>>;
