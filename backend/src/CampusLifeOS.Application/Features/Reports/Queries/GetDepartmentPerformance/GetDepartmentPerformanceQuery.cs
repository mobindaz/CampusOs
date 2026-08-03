namespace CampusLifeOS.Application.Features.Reports.Queries.GetDepartmentPerformance;

using System.Collections.Generic;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Reports.DTOs;
using CampusLifeOS.Domain.Models;
using MediatR;

public record GetDepartmentPerformanceQuery(AnalyticsSearchParams SearchParams) : IRequest<Result<IReadOnlyList<DepartmentPerformanceDto>>>;
