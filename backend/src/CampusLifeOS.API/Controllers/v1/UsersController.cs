using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Domain.Entities.Identity;
using CampusLifeOS.Infrastructure.Persistence;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace CampusLifeOS.API.Controllers.v1
{
    [ApiController]
    [Route("api/v1/users")]
    [Authorize]
    public class UsersController : ControllerBase
    {
        private readonly ApplicationDbContext _dbContext;

        public UsersController(ApplicationDbContext dbContext)
        {
            _dbContext = dbContext;
        }

        [HttpGet]
        public async Task<IActionResult> GetUsers([FromQuery] string? search, [FromQuery] Guid? roleId, [FromQuery] Guid? departmentId)
        {
            var query = _dbContext.Users.AsNoTracking().Include(u => u.Role).AsQueryable();

            if (!string.IsNullOrEmpty(search))
            {
                query = query.Where(u => u.FirstName.Contains(search) || u.LastName.Contains(search) || u.Email.Contains(search) || u.Username.Contains(search));
            }
            if (roleId.HasValue) query = query.Where(u => u.RoleId == roleId.Value);

            var users = await query
                .OrderByDescending(u => u.CreatedAt)
                .Select(u => new
                {
                    u.Id,
                    u.FirstName,
                    u.LastName,
                    u.FullName,
                    u.Email,
                    u.Username,
                    u.PhoneNumber,
                    u.Status,
                    u.RoleId,
                    RoleName = u.Role != null ? u.Role.Name : "User",
                    IsLockedOut = u.LockoutEndsAt.HasValue && u.LockoutEndsAt.Value > DateTime.UtcNow,
                    u.LastLoginAt,
                    u.CreatedAt
                })
                .ToListAsync();

            return Ok(new ApiResponse<object> { success = true, isSuccess = true, statusCode = 200, data = users, message = "Users retrieved" });
        }

        [HttpPost]
        public async Task<IActionResult> CreateUser([FromBody] CreateAdminUserDto dto)
        {
            var user = User.Create(dto.FirstName, dto.LastName, dto.Email, dto.Username, dto.PasswordHash, dto.RoleId);
            user.SetEmailVerified();
            _dbContext.Users.Add(user);
            await _dbContext.SaveChangesAsync();

            if (dto.DepartmentIds != null && dto.DepartmentIds.Any())
            {
                foreach (var deptId in dto.DepartmentIds)
                {
                    _dbContext.UserDepartments.Add(UserDepartment.Create(user.Id, deptId));
                }
                await _dbContext.SaveChangesAsync();
            }

            return Ok(new ApiResponse<User> { success = true, isSuccess = true, statusCode = 201, data = user, message = "User created successfully" });
        }

        [HttpPost("bulk")]
        public async Task<IActionResult> BulkCreateUsers([FromBody] List<CreateAdminUserDto> dtos)
        {
            int createdCount = 0;
            foreach (var dto in dtos)
            {
                var user = User.Create(dto.FirstName, dto.LastName, dto.Email, dto.Username, dto.PasswordHash, dto.RoleId);
                user.SetEmailVerified();
                _dbContext.Users.Add(user);
                createdCount++;
            }
            await _dbContext.SaveChangesAsync();

            return Ok(new ApiResponse<object> { success = true, isSuccess = true, statusCode = 201, message = $"Successfully bulk created {createdCount} users" });
        }

        [HttpPost("{id:guid}/reset-password")]
        public async Task<IActionResult> ResetPassword(Guid id, [FromBody] ResetPasswordDto dto)
        {
            var user = await _dbContext.Users.FindAsync(id);
            if (user == null) return NotFound();

            user.UpdatePassword(dto.NewPasswordHash);
            await _dbContext.SaveChangesAsync();
            return Ok(new ApiResponse<object> { success = true, isSuccess = true, statusCode = 200, message = "Password reset successfully" });
        }

        [PATCH("{id:guid}/status")]
        public async Task<IActionResult> UpdateUserStatus(Guid id, [FromBody] UpdateUserStatusDto dto)
        {
            var user = await _dbContext.Users.FindAsync(id);
            if (user == null) return NotFound();

            if (dto.Deactivate) user.Deactivate(); else user.Activate();
            await _dbContext.SaveChangesAsync();
            return Ok(new ApiResponse<object> { success = true, isSuccess = true, statusCode = 200, message = "User status updated" });
        }

        [PATCH("{id:guid}/lockout")]
        public async Task<IActionResult> ToggleLockout(Guid id, [FromBody] ToggleLockoutDto dto)
        {
            var user = await _dbContext.Users.FindAsync(id);
            if (user == null) return NotFound();

            if (dto.Lock) user.Lock(); else user.RecordLogin();
            await _dbContext.SaveChangesAsync();
            return Ok(new ApiResponse<object> { success = true, isSuccess = true, statusCode = 200, message = dto.Lock ? "User locked out" : "User unlocked" });
        }

        [GET("{id:guid}/audit-logs")]
        public async Task<IActionResult> GetUserAuditLogs(Guid id)
        {
            var logs = await _dbContext.AuditLogs
                .AsNoTracking()
                .Where(a => a.UserId == id)
                .OrderByDescending(a => a.Timestamp)
                .Take(50)
                .ToListAsync();

            return Ok(new ApiResponse<object> { success = true, isSuccess = true, statusCode = 200, data = logs, message = "User activity audit logs retrieved" });
        }
    }

    public record CreateAdminUserDto(string FirstName, string LastName, string Email, string Username, string PasswordHash, Guid RoleId, List<Guid>? DepartmentIds);
    public record ResetPasswordDto(string NewPasswordHash);
    public record UpdateUserStatusDto(bool Deactivate);
    public record ToggleLockoutDto(bool Lock);
}
