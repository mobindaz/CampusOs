using System;
using System.Threading.Tasks;
using CampusLifeOS.API.Authentication;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Complaints.Commands.AddComplaintComment;
using CampusLifeOS.Application.Features.Complaints.Commands.AssignComplaint;
using CampusLifeOS.Application.Features.Complaints.Commands.DeleteComplaint;
using CampusLifeOS.Application.Features.Complaints.Commands.FileComplaint;
using CampusLifeOS.Application.Features.Complaints.Commands.UpdateComplaintStatus;
using CampusLifeOS.Application.Features.Complaints.DTOs;
using CampusLifeOS.Application.Features.Complaints.Queries.ExportComplaints;
using CampusLifeOS.Application.Features.Complaints.Queries.GetComplaintById;
using CampusLifeOS.Application.Features.Complaints.Queries.GetComplaints;
using CampusLifeOS.Application.Features.Complaints.Queries.GetComplaintStats;
using CampusLifeOS.Application.Features.Complaints.Queries.GetMyComplaints;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace CampusLifeOS.API.Controllers.v1;

[ApiController]
[Route("api/v1/complaints")]
[Authorize]
public class ComplaintsController : BaseApiController
{
    [HttpGet]
    [HasPermission("Complaints.View")]
    public async Task<IActionResult> GetComplaints([FromQuery] GetComplaintsQuery query)
    {
        return HandleResult(await Sender.Send(query));
    }

    [HttpGet("{id:guid}")]
    public async Task<IActionResult> GetComplaintById(Guid id)
    {
        return HandleResult(await Sender.Send(new GetComplaintByIdQuery(id)));
    }

    [HttpPost]
    [HasPermission("Complaints.File")]
    public async Task<IActionResult> FileComplaint([FromBody] FileComplaintDto dto)
    {
        var result = await Sender.Send(new FileComplaintCommand(dto));
        if (result.IsSuccess)
        {
            return CreatedAtAction(nameof(GetComplaintById), new { id = result.Value.Id }, ApiResponse<ComplaintDetailDto>.Ok(result.Value));
        }
        return HandleResult(result);
    }

    [HttpPatch("{id:guid}/status")]
    [HasPermission("Complaints.UpdateStatus")]
    public async Task<IActionResult> UpdateStatus(Guid id, [FromBody] UpdateComplaintStatusDto dto)
    {
        if (id != dto.ComplaintId) return BadRequest();
        return HandleResult(await Sender.Send(new UpdateComplaintStatusCommand(dto)));
    }

    [HttpPatch("{id:guid}/assign")]
    [HasPermission("Complaints.Assign")]
    public async Task<IActionResult> Assign(Guid id, [FromBody] AssignComplaintDto dto)
    {
        if (id != dto.ComplaintId) return BadRequest();
        return HandleResult(await Sender.Send(new AssignComplaintCommand(dto)));
    }

    [HttpPost("{id:guid}/comments")]
    public async Task<IActionResult> AddComment(Guid id, [FromBody] AddCommentDto dto)
    {
        if (id != dto.ComplaintId) return BadRequest();
        return HandleResult(await Sender.Send(new AddComplaintCommentCommand(dto)));
    }

    [HttpDelete("{id:guid}")]
    [HasPermission("Complaints.Delete")]
    public async Task<IActionResult> DeleteComplaint(Guid id)
    {
        var result = await Sender.Send(new DeleteComplaintCommand(id));
        if (result.IsSuccess) return NoContent();
        return HandleResult(result);
    }

    [HttpGet("my")]
    public async Task<IActionResult> GetMyComplaints()
    {
        return HandleResult(await Sender.Send(new GetMyComplaintsQuery()));
    }

    [HttpGet("stats")]
    [HasPermission("Complaints.View")]
    public async Task<IActionResult> GetStats()
    {
        return HandleResult(await Sender.Send(new GetComplaintStatsQuery()));
    }

    [HttpGet("export")]
    [HasPermission("Complaints.Export")]
    public async Task<IActionResult> Export([FromQuery] ExportComplaintsQuery query)
    {
        var result = await Sender.Send(query);
        if (!result.IsSuccess) return HandleResult(result);
        
        var isPdf = query.Format.Equals("pdf", StringComparison.OrdinalIgnoreCase);
        var contentType = isPdf ? "application/pdf" : "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet";
        var fileName = $"Complaints_{DateTime.UtcNow:yyyyMMddHHmmss}.{(isPdf ? "pdf" : "xlsx")}";
        
        return File(result.Value, contentType, fileName);
    }
}
