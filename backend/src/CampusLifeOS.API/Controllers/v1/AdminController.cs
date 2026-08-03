using System;
using System.Threading.Tasks;
using CampusLifeOS.API.Authentication;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Admin.Commands.ForcePasswordReset;
using CampusLifeOS.Application.Features.Admin.Commands.LockUser;
using CampusLifeOS.Application.Features.Admin.Commands.UnlockUser;
using CampusLifeOS.Application.Features.Admin.Commands.UpdateRolePermissions;
using CampusLifeOS.Application.Features.Admin.Commands.UpdateSystemSettings;
using CampusLifeOS.Application.Features.Admin.Commands.UpdateUserRole;
using CampusLifeOS.Application.Features.Admin.DTOs;
using CampusLifeOS.Application.Features.Admin.Queries.GetAdminDashboard;
using CampusLifeOS.Application.Features.Admin.Queries.GetAuditLogs;
using CampusLifeOS.Application.Features.Admin.Queries.GetRoleMatrix;
using CampusLifeOS.Application.Features.Admin.Queries.GetSystemHealth;
using CampusLifeOS.Application.Features.Admin.Queries.GetSystemSettings;
using CampusLifeOS.Application.Features.Admin.Queries.GetSystemUsers;
using CampusLifeOS.Domain.Enumerations;
using CampusLifeOS.Domain.Models;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace CampusLifeOS.API.Controllers.v1;

[ApiController]
[Route("api/v1/admin")]
[Authorize]
public class AdminController : BaseApiController
{
    [HttpGet("dashboard")]
    [HasPermission("Admin.ViewDashboard")]
    public async Task<IActionResult> GetDashboard()
    {
        var result = await Sender.Send(new GetAdminDashboardQuery());
        return HandleResult(result);
    }

    [HttpGet("health")]
    [HasPermission("Admin.ViewHealth")]
    public async Task<IActionResult> GetHealth()
    {
        var result = await Sender.Send(new GetSystemHealthQuery());
        return HandleResult(result);
    }

    [HttpGet("settings")]
    [HasPermission("Admin.ViewSettings")]
    public async Task<IActionResult> GetSettings([FromQuery] SettingCategory? category)
    {
        var result = await Sender.Send(new GetSystemSettingsQuery(category));
        return HandleResult(result);
    }

    [HttpPut("settings")]
    [HasPermission("Admin.ManageSettings")]
    public async Task<IActionResult> UpdateSettings([FromBody] UpdateSystemSettingsCommand command)
    {
        var result = await Sender.Send(command);
        return HandleResult(result);
    }

    [HttpGet("audit-logs")]
    [HasPermission("Admin.ViewAuditLogs")]
    public async Task<IActionResult> GetAuditLogs([FromQuery] AuditLogSearchParams parameters)
    {
        var result = await Sender.Send(new GetAuditLogsQuery(parameters));
        return HandleResult(result);
    }

    [HttpGet("users")]
    [HasPermission("Admin.ManageUsers")]
    public async Task<IActionResult> GetUsers([FromQuery] string? searchTerm, [FromQuery] int pageNumber = 1, [FromQuery] int pageSize = 20)
    {
        var result = await Sender.Send(new GetSystemUsersQuery(searchTerm, pageNumber, pageSize));
        return HandleResult(result);
    }

    [HttpPatch("users/{userId:guid}/lock")]
    [HasPermission("Admin.ManageUsers")]
    public async Task<IActionResult> LockUser(Guid userId, [FromBody] string reason)
    {
        var result = await Sender.Send(new LockUserCommand(userId, reason));
        return HandleResult(result);
    }

    [HttpPatch("users/{userId:guid}/unlock")]
    [HasPermission("Admin.ManageUsers")]
    public async Task<IActionResult> UnlockUser(Guid userId)
    {
        var result = await Sender.Send(new UnlockUserCommand(userId));
        return HandleResult(result);
    }

    [HttpPost("users/{userId:guid}/reset-password")]
    [HasPermission("Admin.ManageUsers")]
    public async Task<IActionResult> ResetPassword(Guid userId, [FromBody] string newPassword)
    {
        var result = await Sender.Send(new ForcePasswordResetCommand(userId, newPassword));
        return HandleResult(result);
    }

    [HttpPatch("users/{userId:guid}/role")]
    [HasPermission("Admin.ManageUsers")]
    public async Task<IActionResult> UpdateUserRole(Guid userId, [FromBody] string newRole)
    {
        var result = await Sender.Send(new UpdateUserRoleCommand(userId, newRole));
        return HandleResult(result);
    }

    [HttpGet("role-matrix")]
    [HasPermission("Admin.ManageRoles")]
    public async Task<IActionResult> GetRoleMatrix()
    {
        var result = await Sender.Send(new GetRoleMatrixQuery());
        return HandleResult(result);
    }

    [HttpPut("role-matrix")]
    [HasPermission("Admin.ManageRoles")]
    public async Task<IActionResult> UpdateRoleMatrix([FromBody] UpdateRolePermissionsCommand command)
    {
        var result = await Sender.Send(command);
        return HandleResult(result);
    }
}
