using System;
using System.Threading.Tasks;
using CampusLifeOS.API.Authentication;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Hostel.Commands.AllocateRoom;
using CampusLifeOS.Application.Features.Hostel.Commands.CreateHostelBlock;
using CampusLifeOS.Application.Features.Hostel.Commands.CreateHostelRoom;
using CampusLifeOS.Application.Features.Hostel.Commands.DeallocateRoom;
using CampusLifeOS.Application.Features.Hostel.DTOs;
using CampusLifeOS.Application.Features.Hostel.Queries.ExportHostelAllocations;
using CampusLifeOS.Application.Features.Hostel.Queries.GetHostelBlocks;
using CampusLifeOS.Application.Features.Hostel.Queries.GetHostelRooms;
using CampusLifeOS.Application.Features.Hostel.Queries.GetHostelStats;
using CampusLifeOS.Application.Features.Hostel.Queries.GetRoomAllocations;
using CampusLifeOS.Application.Features.Hostel.Queries.GetStudentHostelAllocation;
using CampusLifeOS.Domain.Models;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace CampusLifeOS.API.Controllers.v1;

[ApiController]
[Route("api/v1/hostels")]
[Authorize]
public class HostelController : BaseApiController
{
    [HttpGet("blocks")]
    public async Task<IActionResult> GetBlocks() => HandleResult(await Sender.Send(new GetHostelBlocksQuery()));

    [HttpPost("blocks")]
    [HasPermission("Hostel.ManageBlocks")]
    public async Task<IActionResult> CreateBlock([FromBody] CreateHostelBlockDto data)
    {
        var result = await Sender.Send(new CreateHostelBlockCommand(data));
        if (result.IsSuccess)
        {
            return CreatedAtAction(nameof(GetBlocks), new { }, ApiResponse<HostelBlockDto>.Ok(result.Value));
        }
        return HandleResult(result);
    }

    [HttpGet("rooms")]
    public async Task<IActionResult> GetRooms([FromQuery] HostelRoomSearchParams p) => HandleResult(await Sender.Send(new GetHostelRoomsQuery(p)));

    [HttpPost("rooms")]
    [HasPermission("Hostel.ManageRooms")]
    public async Task<IActionResult> CreateRoom([FromBody] CreateHostelRoomDto data)
    {
        var result = await Sender.Send(new CreateHostelRoomCommand(data));
        if (result.IsSuccess)
        {
            return CreatedAtAction(nameof(GetRooms), new { }, ApiResponse<HostelRoomDto>.Ok(result.Value));
        }
        return HandleResult(result);
    }

    [HttpGet("allocations")]
    [HasPermission("Hostel.ViewAllocations")]
    public async Task<IActionResult> GetAllocations([FromQuery] RoomAllocationSearchParams p) => HandleResult(await Sender.Send(new GetRoomAllocationsQuery(p)));

    [HttpPost("allocations")]
    [HasPermission("Hostel.AllocateRoom")]
    public async Task<IActionResult> AllocateRoom([FromBody] AllocateRoomDto data)
    {
        var result = await Sender.Send(new AllocateRoomCommand(data));
        if (result.IsSuccess)
        {
            return CreatedAtAction(nameof(GetAllocations), new { }, ApiResponse<RoomAllocationDto>.Ok(result.Value));
        }
        return HandleResult(result);
    }

    [HttpPatch("allocations/{id:guid}/vacate")]
    [HasPermission("Hostel.AllocateRoom")]
    public async Task<IActionResult> DeallocateRoom(Guid id)
    {
        var result = await Sender.Send(new DeallocateRoomCommand(id));
        if (result.IsSuccess) return NoContent();
        return HandleResult(result);
    }

    [HttpGet("student/{studentId:guid}/allocation")]
    public async Task<IActionResult> GetStudentAllocation(Guid studentId) => HandleResult(await Sender.Send(new GetStudentHostelAllocationQuery(studentId)));

    [HttpGet("stats")]
    [HasPermission("Hostel.View")]
    public async Task<IActionResult> GetStats() => HandleResult(await Sender.Send(new GetHostelStatsQuery()));

    [HttpGet("export")]
    [HasPermission("Hostel.Export")]
    public async Task<IActionResult> Export([FromQuery] string format, [FromQuery] RoomAllocationSearchParams p)
    {
        var result = await Sender.Send(new ExportHostelAllocationsQuery(format, p));
        if (result.IsSuccess)
        {
            var isPdf = format.Equals("pdf", StringComparison.OrdinalIgnoreCase);
            var contentType = isPdf ? "application/pdf" : "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet";
            var fileName = $"HostelAllocations_{DateTime.UtcNow:yyyyMMddHHmmss}.{(isPdf ? "pdf" : "xlsx")}";
            return File(result.Value, contentType, fileName);
        }
        return HandleResult(result);
    }
}
