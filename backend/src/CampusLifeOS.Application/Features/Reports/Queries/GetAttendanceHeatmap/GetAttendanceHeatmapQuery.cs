namespace CampusLifeOS.Application.Features.Reports.Queries.GetAttendanceHeatmap;

using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Reports.DTOs;
using CampusLifeOS.Domain.Models;
using MediatR;

public record GetAttendanceHeatmapQuery(AnalyticsSearchParams SearchParams) : IRequest<Result<AttendanceHeatmapDto>>;
