using System;
using System.Threading.Tasks;
using CampusLifeOS.API.Authentication;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Reports.DTOs;
using CampusLifeOS.Application.Features.Reports.Queries.ExportAnalyticsReport;
using CampusLifeOS.Application.Features.Reports.Queries.GetAttendanceHeatmap;
using CampusLifeOS.Application.Features.Reports.Queries.GetComplaintsAnalytics;
using CampusLifeOS.Application.Features.Reports.Queries.GetDepartmentPerformance;
using CampusLifeOS.Application.Features.Reports.Queries.GetExecutiveDashboard;
using CampusLifeOS.Application.Features.Reports.Queries.GetLibraryAnalytics;
using CampusLifeOS.Application.Features.Reports.Queries.GetPlacementAnalytics;
using CampusLifeOS.Application.Features.Reports.Queries.GetRevenueAnalytics;
using CampusLifeOS.Application.Features.Reports.Queries.GetTransportAnalytics;
using CampusLifeOS.Application.Features.Reports.Queries.GetUserActivityAnalytics;
using CampusLifeOS.Domain.Models;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace CampusLifeOS.API.Controllers.v1;

[ApiController]
[Route("api/v1/reports")]
[Authorize]
public class ReportsController : BaseApiController
{
    [HttpGet("dashboard")]
    [HasPermission("Reports.View")]
    public async Task<IActionResult> GetExecutiveDashboard([FromQuery] AnalyticsSearchParams searchParams)
    {
        var result = await Sender.Send(new GetExecutiveDashboardQuery(searchParams));
        return HandleResult(result);
    }

    [HttpGet("user-activity")]
    [HasPermission("Reports.View")]
    public async Task<IActionResult> GetUserActivityAnalytics([FromQuery] AnalyticsSearchParams searchParams)
    {
        var result = await Sender.Send(new GetUserActivityAnalyticsQuery(searchParams));
        return HandleResult(result);
    }

    [HttpGet("attendance-heatmap")]
    [HasPermission("Reports.View")]
    public async Task<IActionResult> GetAttendanceHeatmap([FromQuery] AnalyticsSearchParams searchParams)
    {
        var result = await Sender.Send(new GetAttendanceHeatmapQuery(searchParams));
        return HandleResult(result);
    }

    [HttpGet("department-performance")]
    [HasPermission("Reports.View")]
    public async Task<IActionResult> GetDepartmentPerformance([FromQuery] AnalyticsSearchParams searchParams)
    {
        var result = await Sender.Send(new GetDepartmentPerformanceQuery(searchParams));
        return HandleResult(result);
    }

    [HttpGet("revenue")]
    [HasPermission("Reports.ViewFinance")]
    public async Task<IActionResult> GetRevenueAnalytics([FromQuery] AnalyticsSearchParams searchParams)
    {
        var result = await Sender.Send(new GetRevenueAnalyticsQuery(searchParams));
        return HandleResult(result);
    }

    [HttpGet("complaints")]
    [HasPermission("Reports.View")]
    public async Task<IActionResult> GetComplaintsAnalytics([FromQuery] AnalyticsSearchParams searchParams)
    {
        var result = await Sender.Send(new GetComplaintsAnalyticsQuery(searchParams));
        return HandleResult(result);
    }

    [HttpGet("library")]
    [HasPermission("Reports.View")]
    public async Task<IActionResult> GetLibraryAnalytics([FromQuery] AnalyticsSearchParams searchParams)
    {
        var result = await Sender.Send(new GetLibraryAnalyticsQuery(searchParams));
        return HandleResult(result);
    }

    [HttpGet("placement")]
    [HasPermission("Reports.View")]
    public async Task<IActionResult> GetPlacementAnalytics([FromQuery] AnalyticsSearchParams searchParams)
    {
        var result = await Sender.Send(new GetPlacementAnalyticsQuery(searchParams));
        return HandleResult(result);
    }

    [HttpGet("transport")]
    [HasPermission("Reports.View")]
    public async Task<IActionResult> GetTransportAnalytics([FromQuery] AnalyticsSearchParams searchParams)
    {
        var result = await Sender.Send(new GetTransportAnalyticsQuery(searchParams));
        return HandleResult(result);
    }

    [HttpGet("export")]
    [HasPermission("Reports.Export")]
    public async Task<IActionResult> ExportReport([FromQuery] string format, [FromQuery] AnalyticsSearchParams searchParams)
    {
        var result = await Sender.Send(new ExportAnalyticsReportQuery(format, searchParams));
        if (result.IsSuccess)
        {
            var isPdf = format.Equals("pdf", StringComparison.OrdinalIgnoreCase);
            var contentType = isPdf ? "application/pdf" : "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet";
            var fileName = $"ExecutiveAnalyticsReport_{DateTime.UtcNow:yyyyMMddHHmmss}.{(isPdf ? "pdf" : "xlsx")}";
            return File(result.Value, contentType, fileName);
        }
        return HandleResult(result);
    }
}
