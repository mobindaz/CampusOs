using System;
using System.Threading.Tasks;
using CampusLifeOS.API.Authentication;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.TC.Commands.ApplyTC;
using CampusLifeOS.Application.Features.TC.Commands.ClearStage;
using CampusLifeOS.Application.Features.TC.Commands.IssueCertificate;
using CampusLifeOS.Application.Features.TC.Commands.MarkDue;
using CampusLifeOS.Application.Features.TC.Commands.ResolveDue;
using CampusLifeOS.Application.Features.TC.Commands.SaveWorkflowConfig;
using CampusLifeOS.Application.Features.TC.DTOs;
using CampusLifeOS.Application.Features.TC.Queries.ExportTCs;
using CampusLifeOS.Application.Features.TC.Queries.GetTCApplications;
using CampusLifeOS.Application.Features.TC.Queries.GetTCById;
using CampusLifeOS.Application.Features.TC.Queries.GetTCStats;
using CampusLifeOS.Application.Features.TC.Queries.GetWorkflowConfig;
using CampusLifeOS.Application.Features.TC.Queries.VerifyTC;
using CampusLifeOS.Domain.Models;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace CampusLifeOS.API.Controllers.v1;

[ApiController]
[Route("api/v1/tc")]
[Authorize]
public class TransferCertificateController : BaseApiController
{
    [HttpGet]
    [HasPermission("TC.ViewAll")]
    public async Task<IActionResult> Get([FromQuery] TCSearchParams parameters)
    {
        var result = await Sender.Send(new GetTCApplicationsQuery(parameters));
        return HandleResult(result);
    }

    [HttpGet("{id:guid}")]
    public async Task<IActionResult> GetById(Guid id)
    {
        var result = await Sender.Send(new GetTCByIdQuery(id));
        return HandleResult(result);
    }

    [HttpPost("apply")]
    [HasPermission("TC.Apply")]
    public async Task<IActionResult> Apply([FromBody] ApplyTCDto request)
    {
        var result = await Sender.Send(new ApplyTCCommand(request));
        if (result.IsSuccess)
        {
            return CreatedAtAction(nameof(GetById), new { id = result.Value.Id }, ApiResponse<TCApplicationDto>.Ok(result.Value));
        }
        return HandleResult(result);
    }

    [HttpPatch("{id:guid}/clear-stage")]
    public async Task<IActionResult> ClearStage(Guid id, [FromBody] ClearStageDto request)
    {
        if (id != request.ApplicationId) return BadRequest();
        var result = await Sender.Send(new ClearStageCommand(request));
        return HandleResult(result);
    }

    [HttpPost("{id:guid}/mark-due")]
    public async Task<IActionResult> MarkDue(Guid id, [FromBody] MarkDueDto request)
    {
        if (id != request.ApplicationId) return BadRequest();
        var result = await Sender.Send(new MarkDueCommand(request));
        return HandleResult(result);
    }

    [HttpPatch("dues/{dueId:guid}/resolve")]
    public async Task<IActionResult> ResolveDue(Guid dueId, [FromBody] ResolveDueDto request)
    {
        if (dueId != request.DueId) return BadRequest();
        var result = await Sender.Send(new ResolveDueCommand(request));
        return HandleResult(result);
    }

    [HttpPost("{id:guid}/issue")]
    [HasPermission("TC.ApprovePrincipal")]
    public async Task<IActionResult> IssueCertificate(Guid id, [FromBody] IssueCertificateCommand request)
    {
        if (id != request.ApplicationId) return BadRequest();
        var result = await Sender.Send(request);
        return HandleResult(result);
    }

    [HttpGet("verify/{certificateNumber}")]
    [AllowAnonymous]
    public async Task<IActionResult> Verify(string certificateNumber)
    {
        var result = await Sender.Send(new VerifyTCQuery(certificateNumber));
        return HandleResult(result);
    }

    [HttpGet("workflow-config")]
    public async Task<IActionResult> GetWorkflowConfig([FromQuery] Guid? departmentId)
    {
        var result = await Sender.Send(new GetWorkflowConfigQuery(departmentId));
        return HandleResult(result);
    }

    [HttpPost("workflow-config")]
    [HasPermission("TC.ConfigureWorkflow")]
    public async Task<IActionResult> SaveWorkflowConfig([FromBody] SaveWorkflowConfigCommand request)
    {
        var result = await Sender.Send(request);
        if (result.IsSuccess)
        {
            return CreatedAtAction(nameof(GetWorkflowConfig), new { departmentId = request.DepartmentId }, ApiResponse<TCWorkflowConfigDto>.Ok(result.Value));
        }
        return HandleResult(result);
    }

    [HttpGet("stats")]
    [HasPermission("TC.ViewAll")]
    public async Task<IActionResult> GetStats()
    {
        var result = await Sender.Send(new GetTCStatsQuery());
        return HandleResult(result);
    }

    [HttpGet("export")]
    [HasPermission("TC.Export")]
    public async Task<IActionResult> Export([FromQuery] string format, [FromQuery] TCSearchParams parameters)
    {
        var result = await Sender.Send(new ExportTCsQuery(format, parameters));
        if (result.IsSuccess)
        {
            var isPdf = format.Equals("pdf", StringComparison.OrdinalIgnoreCase);
            var contentType = isPdf ? "application/pdf" : "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet";
            var fileName = $"TransferCertificates_{DateTime.UtcNow:yyyyMMddHHmmss}.{(isPdf ? "pdf" : "xlsx")}";
            return File(result.Value, contentType, fileName);
        }
        return HandleResult(result);
    }
}
