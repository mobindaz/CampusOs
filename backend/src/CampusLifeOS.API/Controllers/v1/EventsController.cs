using System;
using System.Threading.Tasks;
using CampusLifeOS.API.Authentication;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Events.Commands.CancelEvent;
using CampusLifeOS.Application.Features.Events.Commands.CancelRegistration;
using CampusLifeOS.Application.Features.Events.Commands.CreateEvent;
using CampusLifeOS.Application.Features.Events.Commands.DeleteEvent;
using CampusLifeOS.Application.Features.Events.Commands.MarkAttendance;
using CampusLifeOS.Application.Features.Events.Commands.PublishEvent;
using CampusLifeOS.Application.Features.Events.Commands.RegisterForEvent;
using CampusLifeOS.Application.Features.Events.Commands.UpdateEvent;
using CampusLifeOS.Application.Features.Events.DTOs;
using CampusLifeOS.Application.Features.Events.Queries.ExportEvents;
using CampusLifeOS.Application.Features.Events.Queries.GetEventById;
using CampusLifeOS.Application.Features.Events.Queries.GetEventRegistrations;
using CampusLifeOS.Application.Features.Events.Queries.GetEvents;
using CampusLifeOS.Application.Features.Events.Queries.GetEventStats;
using CampusLifeOS.Application.Features.Events.Queries.GetUpcomingEvents;
using CampusLifeOS.Domain.Models;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace CampusLifeOS.API.Controllers.v1;

[ApiController]
[Route("api/v1/events")]
[Authorize]
public class EventsController : BaseApiController
{
    [HttpGet]
    public async Task<IActionResult> GetEvents([FromQuery] EventSearchParams searchParams)
        => HandleResult(await Sender.Send(new GetEventsQuery(searchParams)));

    [HttpGet("{id:guid}")]
    public async Task<IActionResult> GetEventById(Guid id)
        => HandleResult(await Sender.Send(new GetEventByIdQuery(id)));

    [HttpPost]
    [HasPermission("Events.Create")]
    public async Task<IActionResult> CreateEvent([FromBody] CreateEventDto dto)
    {
        var result = await Sender.Send(new CreateEventCommand(dto));
        if (result.IsSuccess)
        {
            return CreatedAtAction(nameof(GetEventById), new { id = result.Value.Id }, ApiResponse<CampusEventDto>.Ok(result.Value));
        }
        return HandleResult(result);
    }

    [HttpPut("{id:guid}")]
    [HasPermission("Events.Update")]
    public async Task<IActionResult> UpdateEvent(Guid id, [FromBody] UpdateEventDto dto)
        => HandleResult(await Sender.Send(new UpdateEventCommand(id, dto)));

    [HttpDelete("{id:guid}")]
    [HasPermission("Events.Delete")]
    public async Task<IActionResult> DeleteEvent(Guid id)
    {
        var result = await Sender.Send(new DeleteEventCommand(id));
        if (result.IsSuccess) return NoContent();
        return HandleResult(result);
    }

    [HttpPatch("{id:guid}/publish")]
    [HasPermission("Events.Publish")]
    public async Task<IActionResult> PublishEvent(Guid id)
        => HandleResult(await Sender.Send(new PublishEventCommand(id)));

    [HttpPatch("{id:guid}/cancel")]
    [HasPermission("Events.Cancel")]
    public async Task<IActionResult> CancelEvent(Guid id)
        => HandleResult(await Sender.Send(new CancelEventCommand(id)));

    [HttpGet("{id:guid}/registrations")]
    public async Task<IActionResult> GetEventRegistrations(Guid id)
        => HandleResult(await Sender.Send(new GetEventRegistrationsQuery(id)));

    [HttpPost("register")]
    public async Task<IActionResult> RegisterForEvent([FromBody] RegisterForEventDto dto)
    {
        var result = await Sender.Send(new RegisterForEventCommand(dto));
        if (result.IsSuccess)
        {
            return CreatedAtAction(nameof(GetEventRegistrations), new { id = result.Value.EventId }, ApiResponse<EventRegistrationDto>.Ok(result.Value));
        }
        return HandleResult(result);
    }

    [HttpPatch("registrations/{id:guid}/cancel")]
    public async Task<IActionResult> CancelRegistration(Guid id, [FromQuery] string? reason)
        => HandleResult(await Sender.Send(new CancelRegistrationCommand(id, reason)));

    [HttpPatch("registrations/{id:guid}/attend")]
    [HasPermission("Events.MarkAttendance")]
    public async Task<IActionResult> MarkAttendance(Guid id)
        => HandleResult(await Sender.Send(new MarkAttendanceCommand(id)));

    [HttpGet("upcoming")]
    public async Task<IActionResult> GetUpcomingEvents([FromQuery] int count = 10)
        => HandleResult(await Sender.Send(new GetUpcomingEventsQuery(count)));

    [HttpGet("stats")]
    [HasPermission("Events.View")]
    public async Task<IActionResult> GetEventStats()
        => HandleResult(await Sender.Send(new GetEventStatsQuery()));

    [HttpGet("export")]
    [HasPermission("Events.Export")]
    public async Task<IActionResult> ExportEvents([FromQuery] string format, [FromQuery] EventSearchParams searchParams)
    {
        var result = await Sender.Send(new ExportEventsQuery(format, searchParams));
        if (result.IsSuccess)
        {
            var isPdf = format.Equals("pdf", StringComparison.OrdinalIgnoreCase);
            var contentType = isPdf ? "application/pdf" : "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet";
            var fileName = $"Events_{DateTime.UtcNow:yyyyMMddHHmmss}.{(isPdf ? "pdf" : "xlsx")}";
            return File(result.Value, contentType, fileName);
        }
        return HandleResult(result);
    }
}

