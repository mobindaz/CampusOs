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
    [Route("api/v1/roles")]
    [Authorize]
    public class RoleManagementController : ControllerBase
    {
        private readonly ApplicationDbContext _dbContext;

        public RoleManagementController(ApplicationDbContext dbContext)
        {
            _dbContext = dbContext;
        }

        [HttpGet]
        public async Task<IActionResult> GetRoles()
        {
            var roles = await _dbContext.Roles
                .AsNoTracking()
                .Include(r => r.RolePermissions)
                .ThenInclude(rp => rp.Permission)
                .Select(r => new
                {
                    r.Id,
                    r.Name,
                    r.Description,
                    r.IsSystem,
                    r.IsActive,
                    r.ParentRoleId,
                    r.DepartmentScopeAllowed,
                    AssignedUsersCount = r.Users.Count(),
                    PermissionsCount = r.RolePermissions.Count(),
                    Permissions = r.RolePermissions.Select(rp => rp.Permission != null ? rp.Permission.Name : string.Empty).Where(name => !string.IsNullOrEmpty(name)).ToList()
                })
                .ToListAsync();

            return Ok(new ApiResponse<object> { success = true, isSuccess = true, statusCode = 200, data = roles, message = "Roles retrieved" });
        }

        [HttpPost]
        public async Task<IActionResult> CreateRole([FromBody] CreateRoleDto dto)
        {
            if (await _dbContext.Roles.AnyAsync(r => r.Name.ToLower() == dto.Name.ToLower()))
            {
                return BadRequest(new ApiResponse<object> { success = false, isSuccess = false, statusCode = 400, message = "Role with this name already exists" });
            }

            var role = Role.Create(dto.Name, dto.Description, false, dto.ParentRoleId, dto.DepartmentScopeAllowed ?? true);
            _dbContext.Roles.Add(role);
            await _dbContext.SaveChangesAsync();

            if (dto.PermissionNames != null && dto.PermissionNames.Any())
            {
                var perms = await _dbContext.Permissions.Where(p => dto.PermissionNames.Contains(p.Module + "." + p.Action)).ToListAsync();
                foreach (var p in perms)
                {
                    _dbContext.RolePermissions.Add(RolePermission.Create(role.Id, p.Id));
                }
                await _dbContext.SaveChangesAsync();
            }

            return Ok(new ApiResponse<Role> { success = true, isSuccess = true, statusCode = 201, data = role, message = "Dynamic Role created" });
        }

        [HttpPost("{id:guid}/clone")]
        public async Task<IActionResult> CloneRole(Guid id, [FromBody] CloneRoleDto dto)
        {
            var sourceRole = await _dbContext.Roles
                .Include(r => r.RolePermissions)
                .FirstOrDefaultAsync(r => r.Id == id);

            if (sourceRole == null)
            {
                return NotFound(new ApiResponse<object> { success = false, isSuccess = false, statusCode = 404, message = "Source role not found" });
            }

            var clonedRole = Role.Create(dto.NewRoleName, dto.Description ?? $"Cloned from {sourceRole.Name}", false, sourceRole.Id, sourceRole.DepartmentScopeAllowed);
            _dbContext.Roles.Add(clonedRole);
            await _dbContext.SaveChangesAsync();

            foreach (var rp in sourceRole.RolePermissions)
            {
                _dbContext.RolePermissions.Add(RolePermission.Create(clonedRole.Id, rp.PermissionId));
            }
            await _dbContext.SaveChangesAsync();

            return Ok(new ApiResponse<Role> { success = true, isSuccess = true, statusCode = 201, data = clonedRole, message = "Role cloned successfully" });
        }

        [PATCH("{id:guid}/status")]
        public async Task<IActionResult> UpdateRoleStatus(Guid id, [FromBody] UpdateRoleStatusDto dto)
        {
            var role = await _dbContext.Roles.FindAsync(id);
            if (role == null) return NotFound();

            role.SetActive(dto.IsActive);
            await _dbContext.SaveChangesAsync();
            return Ok(new ApiResponse<object> { success = true, isSuccess = true, statusCode = 200, message = "Role status updated" });
        }

        [HttpPut("{id:guid}/permissions")]
        public async Task<IActionResult> UpdateRolePermissions(Guid id, [FromBody] UpdateRolePermissionsDto dto)
        {
            var role = await _dbContext.Roles.Include(r => r.RolePermissions).FirstOrDefaultAsync(r => r.Id == id);
            if (role == null) return NotFound();

            // Clear existing permissions
            _dbContext.RolePermissions.RemoveRange(role.RolePermissions);

            // Assign new permission set
            if (dto.PermissionNames != null && dto.PermissionNames.Any())
            {
                var perms = await _dbContext.Permissions.Where(p => dto.PermissionNames.Contains(p.Module + "." + p.Action)).ToListAsync();
                foreach (var p in perms)
                {
                    _dbContext.RolePermissions.Add(RolePermission.Create(role.Id, p.Id));
                }
            }

            await _dbContext.SaveChangesAsync();
            return Ok(new ApiResponse<object> { success = true, isSuccess = true, statusCode = 200, message = "Role permissions updated" });
        }

        [HttpDelete("{id:guid}")]
        public async Task<IActionResult> DeleteRole(Guid id)
        {
            var role = await _dbContext.Roles.Include(r => r.Users).FirstOrDefaultAsync(r => r.Id == id);
            if (role == null) return NotFound();

            if (role.IsSystem)
            {
                return BadRequest(new ApiResponse<object> { success = false, isSuccess = false, statusCode = 400, message = "Cannot delete system roles" });
            }

            if (role.Users.Any())
            {
                return BadRequest(new ApiResponse<object> { success = false, isSuccess = false, statusCode = 400, message = "Cannot delete role assigned to active users" });
            }

            _dbContext.Roles.Remove(role);
            await _dbContext.SaveChangesAsync();
            return Ok(new ApiResponse<object> { success = true, isSuccess = true, statusCode = 200, message = "Role deleted" });
        }
    }

        [HttpPost("{id:guid}/assign-users")]
        public async Task<IActionResult> AssignUsersToRole(Guid id, [FromBody] AssignUsersToRoleDto dto)
        {
            var role = await _dbContext.Roles.FindAsync(id);
            if (role == null) return NotFound(new ApiResponse<object> { success = false, isSuccess = false, statusCode = 404, message = "Role not found" });

            if (dto.UserIds != null && dto.UserIds.Any())
            {
                var users = await _dbContext.Users.Where(u => dto.UserIds.Contains(u.Id)).ToListAsync();
                foreach (var user in users)
                {
                    user.AssignRole(role.Id);
                }
                await _dbContext.SaveChangesAsync();
            }

            return Ok(new ApiResponse<object> { success = true, isSuccess = true, statusCode = 200, message = $"Users successfully assigned to role '{role.Name}'" });
        }
    }

    public record CreateRoleDto(string Name, string? Description, Guid? ParentRoleId, bool? DepartmentScopeAllowed, List<string>? PermissionNames);
    public record CloneRoleDto(string NewRoleName, string? Description);
    public record UpdateRoleStatusDto(bool IsActive);
    public record UpdateRolePermissionsDto(List<string> PermissionNames);
    public record AssignUsersToRoleDto(List<Guid> UserIds);
}
