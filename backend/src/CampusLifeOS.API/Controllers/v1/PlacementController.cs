using System;
using System.Threading.Tasks;
using CampusLifeOS.API.Authentication;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Placement.Commands.ApplyForPlacementDrive;
using CampusLifeOS.Application.Features.Placement.Commands.CreateCompany;
using CampusLifeOS.Application.Features.Placement.Commands.CreatePlacementDrive;
using CampusLifeOS.Application.Features.Placement.Commands.DeletePlacementDrive;
using CampusLifeOS.Application.Features.Placement.Commands.UpdateApplicationStatus;
using CampusLifeOS.Application.Features.Placement.Commands.UpdatePlacementDrive;
using CampusLifeOS.Application.Features.Placement.DTOs;
using CampusLifeOS.Application.Features.Placement.Queries.ExportPlacementDrives;
using CampusLifeOS.Application.Features.Placement.Queries.GetCompanies;
using CampusLifeOS.Application.Features.Placement.Queries.GetPlacementApplications;
using CampusLifeOS.Application.Features.Placement.Queries.GetPlacementDriveById;
using CampusLifeOS.Application.Features.Placement.Queries.GetPlacementDrives;
using CampusLifeOS.Application.Features.Placement.Queries.GetPlacementStats;
using CampusLifeOS.Domain.Models;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace CampusLifeOS.API.Controllers.v1;

[ApiController]
[Route("api/v1/placement")]
[Authorize]
public class PlacementController : BaseApiController
{
    [HttpGet("companies")]
    public async Task<IActionResult> GetCompanies() => HandleResult(await Sender.Send(new GetCompaniesQuery()));
    
    [HttpPost("companies")]
    [HasPermission("Placement.ManageCompanies")]
    public async Task<IActionResult> CreateCompany([FromBody] CreateCompanyDto data) => HandleResult(await Sender.Send(new CreateCompanyCommand(data)));
    
    [HttpGet("drives")]
    public async Task<IActionResult> GetDrives([FromQuery] PlacementDriveSearchParams p) => HandleResult(await Sender.Send(new GetPlacementDrivesQuery(p)));
    
    [HttpGet("drives/{id:guid}")]
    public async Task<IActionResult> GetDriveById(Guid id) => HandleResult(await Sender.Send(new GetPlacementDriveByIdQuery(id)));
    
    [HttpPost("drives")]
    [HasPermission("Placement.CreateDrive")]
    public async Task<IActionResult> CreateDrive([FromBody] CreatePlacementDriveDto data)
    {
        var result = await Sender.Send(new CreatePlacementDriveCommand(data));
        if (result.IsSuccess)
        {
            return CreatedAtAction(nameof(GetDriveById), new { id = result.Value.Id }, ApiResponse<PlacementDriveDto>.Ok(result.Value));
        }
        return HandleResult(result);
    }
    
    [HttpPut("drives/{id:guid}")]
    [HasPermission("Placement.UpdateDrive")]
    public async Task<IActionResult> UpdateDrive(Guid id, [FromBody] UpdatePlacementDriveDto data) => HandleResult(await Sender.Send(new UpdatePlacementDriveCommand(id, data)));
    
    [HttpDelete("drives/{id:guid}")]
    [HasPermission("Placement.DeleteDrive")]
    public async Task<IActionResult> DeleteDrive(Guid id)
    {
        var result = await Sender.Send(new DeletePlacementDriveCommand(id));
        if (result.IsSuccess) return NoContent();
        return HandleResult(result);
    }
    
    [HttpPost("drives/{id:guid}/apply")]
    [HasPermission("Placement.Apply")]
    public async Task<IActionResult> Apply(Guid id, [FromBody] ApplyForDriveDto data) => HandleResult(await Sender.Send(new ApplyForPlacementDriveCommand(data)));
    
    [HttpGet("applications")]
    [HasPermission("Placement.ViewApplications")]
    public async Task<IActionResult> GetApplications([FromQuery] ApplicationSearchParams p) => HandleResult(await Sender.Send(new GetPlacementApplicationsQuery(p)));
    
    [HttpPatch("applications/{id:guid}/status")]
    [HasPermission("Placement.UpdateStatus")]
    public async Task<IActionResult> UpdateStatus(Guid id, [FromBody] UpdateApplicationStatusDto data) => HandleResult(await Sender.Send(new UpdateApplicationStatusCommand(data)));
    
    [HttpGet("stats")]
    [HasPermission("Placement.View")]
    public async Task<IActionResult> GetStats() => HandleResult(await Sender.Send(new GetPlacementStatsQuery()));
    
    [HttpGet("export")]
    [HasPermission("Placement.Export")]
    public async Task<IActionResult> Export([FromQuery] string format, [FromQuery] PlacementDriveSearchParams p)
    {
        var result = await Sender.Send(new ExportPlacementDrivesQuery(format, p));
        if (result.IsSuccess)
        {
            var isPdf = format.Equals("pdf", StringComparison.OrdinalIgnoreCase);
            var contentType = isPdf ? "application/pdf" : "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet";
            var fileName = $"PlacementDrives_{DateTime.UtcNow:yyyyMMddHHmmss}.{(isPdf ? "pdf" : "xlsx")}";
            return File(result.Value, contentType, fileName);
        }
        return HandleResult(result);
    }
}
