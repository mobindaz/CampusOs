using System;
using System.Threading.Tasks;
using CampusLifeOS.API.Authentication;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Notifications.Commands.ArchiveNotification;
using CampusLifeOS.Application.Features.Notifications.Commands.CreateNotification;
using CampusLifeOS.Application.Features.Notifications.Commands.CreateTemplate;
using CampusLifeOS.Application.Features.Notifications.Commands.DeleteNotification;
using CampusLifeOS.Application.Features.Notifications.Commands.DismissNotification;
using CampusLifeOS.Application.Features.Notifications.Commands.MarkAllAsRead;
using CampusLifeOS.Application.Features.Notifications.Commands.MarkAsRead;
using CampusLifeOS.Application.Features.Notifications.Commands.UpdateTemplate;
using CampusLifeOS.Application.Features.Notifications.DTOs;
using CampusLifeOS.Application.Features.Notifications.Queries.ExportNotifications;
using CampusLifeOS.Application.Features.Notifications.Queries.GetNotificationById;
using CampusLifeOS.Application.Features.Notifications.Queries.GetNotifications;
using CampusLifeOS.Application.Features.Notifications.Queries.GetNotificationStats;
using CampusLifeOS.Application.Features.Notifications.Queries.GetNotificationTemplates;
using CampusLifeOS.Application.Features.Notifications.Queries.GetUnreadCount;
using CampusLifeOS.Application.Features.Notifications.Queries.GetUserNotifications;
using CampusLifeOS.Domain.Models;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace CampusLifeOS.API.Controllers.v1;

[ApiController]
[Route("api/v1/notifications")]
[Authorize]
public class NotificationsController : BaseApiController
{
    [HttpGet]
    [HasPermission("Notifications.ViewAll")]
    public async Task<IActionResult> GetNotifications([FromQuery] NotificationSearchParams searchParams)
    {
        var result = await Sender.Send(new GetNotificationsQuery(searchParams));
        return HandleResult(result);
    }

    [HttpGet("{id:guid}")]
    public async Task<IActionResult> GetNotificationById(Guid id)
    {
        var result = await Sender.Send(new GetNotificationByIdQuery(id));
        return HandleResult(result);
    }

    [HttpPost]
    [HasPermission("Notifications.Send")]
    public async Task<IActionResult> CreateNotification([FromBody] CreateNotificationDto dto)
    {
        var result = await Sender.Send(new CreateNotificationCommand(dto));
        if (result.IsSuccess)
        {
            return CreatedAtAction(nameof(GetNotificationById), new { id = result.Value.Id }, ApiResponse<NotificationDto>.Ok(result.Value));
        }
        return HandleResult(result);
    }

    [HttpDelete("{id:guid}")]
    [HasPermission("Notifications.Delete")]
    public async Task<IActionResult> DeleteNotification(Guid id)
    {
        var result = await Sender.Send(new DeleteNotificationCommand(id));
        if (result.IsSuccess) return NoContent();
        return HandleResult(result);
    }

    [HttpGet("user/{userId:guid}")]
    public async Task<IActionResult> GetUserNotifications(Guid userId, [FromQuery] NotificationRecipientSearchParams searchParams)
    {
        var result = await Sender.Send(new GetUserNotificationsQuery(userId, searchParams));
        return HandleResult(result);
    }

    [HttpGet("user/{userId:guid}/unread-count")]
    public async Task<IActionResult> GetUnreadCount(Guid userId)
    {
        var result = await Sender.Send(new GetUnreadCountQuery(userId));
        return HandleResult(result);
    }

    [HttpPatch("recipients/{id:guid}/read")]
    public async Task<IActionResult> MarkAsRead(Guid id)
    {
        var result = await Sender.Send(new MarkAsReadCommand(id));
        return HandleResult(result);
    }

    [HttpPatch("user/{userId:guid}/read-all")]
    public async Task<IActionResult> MarkAllAsRead(Guid userId)
    {
        var result = await Sender.Send(new MarkAllAsReadCommand(userId));
        return HandleResult(result);
    }

    [HttpPatch("recipients/{id:guid}/archive")]
    public async Task<IActionResult> ArchiveNotification(Guid id)
    {
        var result = await Sender.Send(new ArchiveNotificationCommand(id));
        return HandleResult(result);
    }

    [HttpPatch("recipients/{id:guid}/dismiss")]
    public async Task<IActionResult> DismissNotification(Guid id)
    {
        var result = await Sender.Send(new DismissNotificationCommand(id));
        return HandleResult(result);
    }

    [HttpGet("templates")]
    [HasPermission("Notifications.ManageTemplates")]
    public async Task<IActionResult> GetNotificationTemplates()
    {
        var result = await Sender.Send(new GetNotificationTemplatesQuery());
        return HandleResult(result);
    }

    [HttpPost("templates")]
    [HasPermission("Notifications.ManageTemplates")]
    public async Task<IActionResult> CreateNotificationTemplate([FromBody] CreateNotificationTemplateDto dto)
    {
        var result = await Sender.Send(new CreateNotificationTemplateCommand(dto));
        if (result.IsSuccess)
        {
            return CreatedAtAction(nameof(GetNotificationTemplates), new { }, ApiResponse<NotificationTemplateDto>.Ok(result.Value));
        }
        return HandleResult(result);
    }

    [HttpPut("templates/{id:guid}")]
    [HasPermission("Notifications.ManageTemplates")]
    public async Task<IActionResult> UpdateNotificationTemplate(Guid id, [FromBody] UpdateNotificationTemplateDto dto)
    {
        var result = await Sender.Send(new UpdateNotificationTemplateCommand(id, dto));
        return HandleResult(result);
    }

    [HttpGet("stats")]
    [HasPermission("Notifications.ViewAll")]
    public async Task<IActionResult> GetNotificationStats()
    {
        var result = await Sender.Send(new GetNotificationStatsQuery());
        return HandleResult(result);
    }

    [HttpGet("export")]
    [HasPermission("Notifications.Export")]
    public async Task<IActionResult> ExportNotifications([FromQuery] string format, [FromQuery] NotificationSearchParams searchParams)
    {
        var result = await Sender.Send(new ExportNotificationsQuery(format, searchParams));
        if (!result.IsSuccess) return HandleResult(result);

        string contentType = format?.ToLower() switch
        {
            "pdf" => "application/pdf",
            _ => "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
        };
        string extension = format?.ToLower() switch
        {
            "pdf" => "pdf",
            _ => "xlsx"
        };
        
        return File(result.Value, contentType, $"Notifications_Export_{DateTime.UtcNow:yyyyMMddHHmmss}.{extension}");
    }
}
