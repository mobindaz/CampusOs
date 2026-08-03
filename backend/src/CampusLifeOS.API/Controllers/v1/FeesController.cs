using System;
using System.Threading.Tasks;
using CampusLifeOS.API.Authentication;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Fees.Commands.CreateFeeStructure;
using CampusLifeOS.Application.Features.Fees.Commands.DeleteFeeStructure;
using CampusLifeOS.Application.Features.Fees.Commands.GenerateFeeInvoice;
using CampusLifeOS.Application.Features.Fees.Commands.RecordFeePayment;
using CampusLifeOS.Application.Features.Fees.Commands.UpdateFeeStructure;
using CampusLifeOS.Application.Features.Fees.DTOs;
using CampusLifeOS.Application.Features.Fees.Queries.ExportFeeInvoices;
using CampusLifeOS.Application.Features.Fees.Queries.GetFeeInvoiceById;
using CampusLifeOS.Application.Features.Fees.Queries.GetFeeInvoices;
using CampusLifeOS.Application.Features.Fees.Queries.GetFeeStats;
using CampusLifeOS.Application.Features.Fees.Queries.GetFeeStructures;
using CampusLifeOS.Application.Features.Fees.Queries.GetStudentFeeSummary;
using CampusLifeOS.Domain.Models;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace CampusLifeOS.API.Controllers.v1;

[ApiController]
[Route("api/v1/fees")]
[Authorize]
public class FeesController : BaseApiController
{
    [HttpGet("structures")]
    public async Task<IActionResult> GetFeeStructures()
    {
        var result = await Sender.Send(new GetFeeStructuresQuery());
        return HandleResult(result);
    }

    [HttpPost("structures")]
    [HasPermission("Fees.Create")]
    public async Task<IActionResult> CreateFeeStructure([FromBody] CreateFeeStructureDto data)
    {
        var result = await Sender.Send(new CreateFeeStructureCommand(data));
        if (result.IsSuccess)
        {
            return CreatedAtAction(nameof(GetFeeStructures), new { }, ApiResponse<FeeStructureDto>.Ok(result.Value));
        }
        return HandleResult(result);
    }

    [HttpPut("structures/{id:guid}")]
    [HasPermission("Fees.Update")]
    public async Task<IActionResult> UpdateFeeStructure(Guid id, [FromBody] UpdateFeeStructureDto data)
    {
        var result = await Sender.Send(new UpdateFeeStructureCommand(id, data));
        return HandleResult(result);
    }

    [HttpDelete("structures/{id:guid}")]
    [HasPermission("Fees.Delete")]
    public async Task<IActionResult> DeleteFeeStructure(Guid id)
    {
        var result = await Sender.Send(new DeleteFeeStructureCommand(id));
        if (result.IsSuccess) return NoContent();
        return HandleResult(result);
    }

    [HttpGet("invoices")]
    [HasPermission("Fees.View")]
    public async Task<IActionResult> GetFeeInvoices([FromQuery] FeeInvoiceSearchParams searchParams)
    {
        var result = await Sender.Send(new GetFeeInvoicesQuery(searchParams));
        return HandleResult(result);
    }

    [HttpGet("invoices/{id:guid}")]
    public async Task<IActionResult> GetFeeInvoiceById(Guid id)
    {
        var result = await Sender.Send(new GetFeeInvoiceByIdQuery(id));
        return HandleResult(result);
    }

    [HttpPost("invoices/generate")]
    [HasPermission("Fees.Create")]
    public async Task<IActionResult> GenerateFeeInvoice([FromBody] GenerateInvoiceDto data)
    {
        var result = await Sender.Send(new GenerateFeeInvoiceCommand(data));
        if (result.IsSuccess)
        {
            return CreatedAtAction(nameof(GetFeeInvoiceById), new { id = result.Value.Id }, ApiResponse<FeeInvoiceDto>.Ok(result.Value));
        }
        return HandleResult(result);
    }

    [HttpPost("payments")]
    [HasPermission("Fees.Payment")]
    public async Task<IActionResult> RecordFeePayment([FromBody] RecordPaymentDto data)
    {
        var result = await Sender.Send(new RecordFeePaymentCommand(data));
        return HandleResult(result);
    }

    [HttpGet("student/{studentId:guid}/summary")]
    public async Task<IActionResult> GetStudentFeeSummary(Guid studentId)
    {
        var result = await Sender.Send(new GetStudentFeeSummaryQuery(studentId));
        return HandleResult(result);
    }

    [HttpGet("stats")]
    [HasPermission("Fees.View")]
    public async Task<IActionResult> GetFeeStats()
    {
        var result = await Sender.Send(new GetFeeStatsQuery());
        return HandleResult(result);
    }

    [HttpGet("export")]
    [HasPermission("Fees.Export")]
    public async Task<IActionResult> ExportFeeInvoices([FromQuery] string format, [FromQuery] FeeInvoiceSearchParams searchParams)
    {
        var result = await Sender.Send(new ExportFeeInvoicesQuery(format, searchParams));
        if (result.IsSuccess)
        {
            var isPdf = format.Equals("pdf", StringComparison.OrdinalIgnoreCase);
            var contentType = isPdf ? "application/pdf" : "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet";
            var fileName = $"FeeInvoices_{DateTime.UtcNow:yyyyMMddHHmmss}.{(isPdf ? "pdf" : "xlsx")}";
            return File(result.Value, contentType, fileName);
        }
        return HandleResult(result);
    }
}
