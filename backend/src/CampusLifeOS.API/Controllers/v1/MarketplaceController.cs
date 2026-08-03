using System;
using System.Threading.Tasks;
using CampusLifeOS.API.Authentication;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Marketplace.Commands.CreateMarketplaceItem;
using CampusLifeOS.Application.Features.Marketplace.Commands.DeleteMarketplaceItem;
using CampusLifeOS.Application.Features.Marketplace.Commands.SendMarketplaceInquiry;
using CampusLifeOS.Application.Features.Marketplace.Commands.UpdateMarketplaceItem;
using CampusLifeOS.Application.Features.Marketplace.Commands.UpdateMarketplaceItemStatus;
using CampusLifeOS.Application.Features.Marketplace.DTOs;
using CampusLifeOS.Application.Features.Marketplace.Queries.ExportMarketplaceItems;
using CampusLifeOS.Application.Features.Marketplace.Queries.GetMarketplaceItemById;
using CampusLifeOS.Application.Features.Marketplace.Queries.GetMarketplaceItems;
using CampusLifeOS.Application.Features.Marketplace.Queries.GetMarketplaceStats;
using CampusLifeOS.Application.Features.Marketplace.Queries.GetMyListings;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace CampusLifeOS.API.Controllers.v1;

[ApiController]
[Route("api/v1/marketplace")]
[Authorize]
public class MarketplaceController : BaseApiController
{
    [HttpGet("items")]
    public async Task<IActionResult> GetItems([FromQuery] GetMarketplaceItemsQuery query)
    {
        return HandleResult(await Sender.Send(query));
    }

    [HttpGet("items/{id:guid}")]
    public async Task<IActionResult> GetItemById(Guid id)
    {
        return HandleResult(await Sender.Send(new GetMarketplaceItemByIdQuery(id)));
    }

    [HttpPost("items")]
    [HasPermission("Marketplace.List")]
    public async Task<IActionResult> CreateItem([FromBody] CreateMarketplaceItemCommand command)
    {
        var result = await Sender.Send(command);
        if (result.IsSuccess)
        {
            return CreatedAtAction(nameof(GetItemById), new { id = result.Value!.Id }, ApiResponse<MarketplaceItemDetailDto>.Ok(result.Value));
        }
        return HandleResult(result);
    }

    [HttpPut("items/{id:guid}")]
    public async Task<IActionResult> UpdateItem(Guid id, [FromBody] UpdateMarketplaceItemCommand command)
    {
        if (id != command.Id) return BadRequest();
        return HandleResult(await Sender.Send(command));
    }

    [HttpPatch("items/{id:guid}/status")]
    public async Task<IActionResult> UpdateStatus(Guid id, [FromBody] UpdateMarketplaceItemStatusCommand command)
    {
        if (id != command.Data.MarketplaceItemId) return BadRequest();
        return HandleResult(await Sender.Send(command));
    }

    [HttpDelete("items/{id:guid}")]
    public async Task<IActionResult> DeleteItem(Guid id)
    {
        var result = await Sender.Send(new DeleteMarketplaceItemCommand(id));
        if (result.IsSuccess) return NoContent();
        return HandleResult(result);
    }

    [HttpPost("items/{id:guid}/inquire")]
    public async Task<IActionResult> Inquire(Guid id, [FromBody] SendMarketplaceInquiryCommand command)
    {
        if (id != command.Data.MarketplaceItemId) return BadRequest();
        return HandleResult(await Sender.Send(command));
    }

    [HttpGet("my-listings")]
    public async Task<IActionResult> GetMyListings()
    {
        return HandleResult(await Sender.Send(new GetMyListingsQuery()));
    }

    [HttpGet("stats")]
    public async Task<IActionResult> GetStats()
    {
        return HandleResult(await Sender.Send(new GetMarketplaceStatsQuery()));
    }

    [HttpGet("export")]
    [HasPermission("Marketplace.Export")]
    public async Task<IActionResult> Export([FromQuery] ExportMarketplaceItemsQuery query)
    {
        var result = await Sender.Send(query);
        if (result.IsSuccess)
        {
            var isPdf = query.Format.Equals("pdf", StringComparison.OrdinalIgnoreCase);
            var contentType = isPdf ? "application/pdf" : "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet";
            var fileName = $"Marketplace_{DateTime.UtcNow:yyyyMMddHHmmss}.{(isPdf ? "pdf" : "xlsx")}";
            return File(result.Value!, contentType, fileName);
        }
        return HandleResult(result);
    }
}
