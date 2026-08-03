using System;
using System.Threading.Tasks;
using CampusLifeOS.API.Authentication;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Transport.Commands.CreateBusRoute;
using CampusLifeOS.Application.Features.Transport.Commands.DeleteBusRoute;
using CampusLifeOS.Application.Features.Transport.Commands.IssueBusPass;
using CampusLifeOS.Application.Features.Transport.Commands.UpdateBusPassStatus;
using CampusLifeOS.Application.Features.Transport.Commands.UpdateBusRoute;
using CampusLifeOS.Application.Features.Transport.DTOs;
using CampusLifeOS.Application.Features.Transport.Queries.ExportBusRoutes;
using CampusLifeOS.Application.Features.Transport.Queries.GetBusPasses;
using CampusLifeOS.Application.Features.Transport.Queries.GetBusRouteById;
using CampusLifeOS.Application.Features.Transport.Queries.GetBusRoutes;
using CampusLifeOS.Application.Features.Transport.Queries.GetStudentBusPass;
using CampusLifeOS.Application.Features.Transport.Queries.GetTransportStats;
using CampusLifeOS.Domain.Models;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace CampusLifeOS.API.Controllers.v1;

[ApiController]
[Route("api/v1/bus")]
[Authorize]
public class BusController : BaseApiController
{
    [HttpGet("routes")]
    public async Task<IActionResult> GetRoutes([FromQuery] BusRouteSearchParams parameters)
    {
        return HandleResult(await Sender.Send(new GetBusRoutesQuery(parameters)));
    }

    [HttpGet("routes/{id:guid}")]
    public async Task<IActionResult> GetRouteById(Guid id)
    {
        return HandleResult(await Sender.Send(new GetBusRouteByIdQuery(id)));
    }

    [HttpPost("routes")]
    [HasPermission("Transport.ManageRoutes")]
    public async Task<IActionResult> CreateRoute([FromBody] CreateBusRouteDto data)
    {
        var result = await Sender.Send(new CreateBusRouteCommand(data));
        return result.IsSuccess ? CreatedAtAction(nameof(GetRouteById), new { id = result.Value.Id }, ApiResponse<BusRouteDto>.Ok(result.Value)) : HandleResult(result);
    }

    [HttpPut("routes/{id:guid}")]
    [HasPermission("Transport.ManageRoutes")]
    public async Task<IActionResult> UpdateRoute(Guid id, [FromBody] UpdateBusRouteDto data)
    {
        return HandleResult(await Sender.Send(new UpdateBusRouteCommand(id, data)));
    }

    [HttpDelete("routes/{id:guid}")]
    [HasPermission("Transport.ManageRoutes")]
    public async Task<IActionResult> DeleteRoute(Guid id)
    {
        var result = await Sender.Send(new DeleteBusRouteCommand(id));
        return result.IsSuccess ? NoContent() : HandleResult(result);
    }

    [HttpGet("passes")]
    [HasPermission("Transport.ViewPasses")]
    public async Task<IActionResult> GetPasses([FromQuery] BusPassSearchParams parameters)
    {
        return HandleResult(await Sender.Send(new GetBusPassesQuery(parameters)));
    }

    [HttpPost("passes/issue")]
    [HasPermission("Transport.IssuePass")]
    public async Task<IActionResult> IssuePass([FromBody] IssueBusPassDto data)
    {
        var result = await Sender.Send(new IssueBusPassCommand(data));
        return result.IsSuccess ? CreatedAtAction(nameof(GetPasses), new { }, ApiResponse<BusPassDto>.Ok(result.Value)) : HandleResult(result);
    }

    [HttpPatch("passes/{id:guid}/status")]
    [HasPermission("Transport.IssuePass")]
    public async Task<IActionResult> UpdatePassStatus(Guid id, [FromBody] UpdateBusPassStatusDto data)
    {
        if (id != data.PassId) return BadRequest();
        return HandleResult(await Sender.Send(new UpdateBusPassStatusCommand(data)));
    }

    [HttpGet("student/{studentId:guid}/pass")]
    public async Task<IActionResult> GetStudentPass(Guid studentId)
    {
        return HandleResult(await Sender.Send(new GetStudentBusPassQuery(studentId)));
    }

    [HttpGet("stats")]
    [HasPermission("Transport.View")]
    public async Task<IActionResult> GetStats()
    {
        return HandleResult(await Sender.Send(new GetTransportStatsQuery()));
    }

    [HttpGet("export")]
    [HasPermission("Transport.Export")]
    public async Task<IActionResult> ExportRoutes([FromQuery] string format, [FromQuery] BusRouteSearchParams parameters)
    {
        var result = await Sender.Send(new ExportBusRoutesQuery(format, parameters));
        if (!result.IsSuccess) return HandleResult(result);

        var isPdf = format.Equals("pdf", StringComparison.OrdinalIgnoreCase);
        var contentType = isPdf ? "application/pdf" : "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet";
        var fileName = $"BusRoutes_{DateTime.UtcNow:yyyyMMddHHmmss}.{(isPdf ? "pdf" : "xlsx")}";
        return File(result.Value!, contentType, fileName);
    }
}
