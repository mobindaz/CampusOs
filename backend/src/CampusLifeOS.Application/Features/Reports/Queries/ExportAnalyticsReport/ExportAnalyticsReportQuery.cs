namespace CampusLifeOS.Application.Features.Reports.Queries.ExportAnalyticsReport;

using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Domain.Models;
using MediatR;

public record ExportAnalyticsReportQuery(string Format, AnalyticsSearchParams SearchParams) : IRequest<Result<byte[]>>;
