using System;
using System.Linq;
using System.Threading.Tasks;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Domain.Entities.Admin;
using CampusLifeOS.Infrastructure.Persistence;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace CampusLifeOS.API.Controllers.v1
{
    [ApiController]
    [Route("api/v1/audit-logs")]
    [Authorize]
    public class AuditLogsController : ControllerBase
    {
        private readonly ApplicationDbContext _dbContext;

        public AuditLogsController(ApplicationDbContext dbContext)
        {
            _dbContext = dbContext;
        }

        [HttpGet]
        public async Task<IActionResult> GetAuditLogs([FromQuery] string? actionType, [FromQuery] string? module, [FromQuery] Guid? userId, [FromQuery] string? search)
        {
            var query = _dbContext.AuditLogs.AsNoTracking().AsQueryable();

            if (!string.IsNullOrEmpty(actionType)) query = query.Where(a => a.ActionType == actionType);
            if (!string.IsNullOrEmpty(module)) query = query.Where(a => a.Module == module);
            if (userId.HasValue) query = query.Where(a => a.UserId == userId.Value);
            if (!string.IsNullOrEmpty(search))
            {
                query = query.Where(a => a.UserName.Contains(search) || a.Description.Contains(search) || a.TargetEntity!.Contains(search));
            }

            var logs = await query
                .OrderByDescending(a => a.Timestamp)
                .Take(100)
                .ToListAsync();

            return Ok(new ApiResponse<object>
            {
                success = true,
                isSuccess = true,
                statusCode = 200,
                data = logs,
                message = "Audit history logs retrieved successfully"
            });
        }

        [HttpPost]
        public async Task<IActionResult> RecordAuditLog([FromBody] CreateAuditLogDto dto)
        {
            var log = AuditLog.Create(
                dto.UserId,
                dto.UserName,
                dto.UserRole,
                dto.ActionType,
                dto.Module,
                dto.Description,
                dto.IpAddress,
                dto.UserAgent,
                dto.TargetEntity,
                dto.TargetEntityId,
                dto.ChangesJson
            );

            _dbContext.AuditLogs.Add(log);
            await _dbContext.SaveChangesAsync();

            return Ok(new ApiResponse<AuditLog> { success = true, isSuccess = true, statusCode = 201, data = log, message = "Audit log recorded" });
        }
    }

    public record CreateAuditLogDto(
        Guid? UserId,
        string UserName,
        string UserRole,
        string ActionType,
        string Module,
        string Description,
        string? IpAddress,
        string? UserAgent,
        string? TargetEntity,
        string? TargetEntityId,
        string? ChangesJson
    );
}
