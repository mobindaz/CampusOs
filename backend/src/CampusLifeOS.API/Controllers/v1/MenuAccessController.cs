using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using CampusLifeOS.Application.Common.Interfaces;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Domain.Entities.Identity;
using CampusLifeOS.Infrastructure.Persistence;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace CampusLifeOS.API.Controllers.v1
{
    [ApiController]
    [Route("api/v1/menus")]
    [Authorize]
    public class MenuAccessController : ControllerBase
    {
        private readonly ApplicationDbContext _dbContext;
        private readonly ICurrentUserService _currentUserService;

        public MenuAccessController(ApplicationDbContext dbContext, ICurrentUserService currentUserService)
        {
            _dbContext = dbContext;
            _currentUserService = currentUserService;
        }

        [HttpGet("my-menus")]
        public async Task<IActionResult> GetMyMenus()
        {
            var userRole = _currentUserService.Role ?? "Student";
            var normalizedRole = userRole.ToLowerInvariant();
            var isSuperAdmin = normalizedRole == "superadmin" || normalizedRole == "super admin" || normalizedRole == "admin" || normalizedRole == "principal";

            var allMenus = await _dbContext.MenuItems
                .AsNoTracking()
                .Where(m => m.IsActive && !m.IsHidden)
                .OrderBy(m => m.SortOrder)
                .ToListAsync();

            // Build hierarchical tree for user
            var parentMenus = allMenus.Where(m => !m.ParentMenuId.HasValue).ToList();
            var menuTree = new List<object>();

            foreach (var parent in parentMenus)
            {
                var children = allMenus.Where(m => m.ParentMenuId == parent.Id).Select(c => new
                {
                    c.Id,
                    c.Title,
                    c.Route,
                    c.Icon,
                    c.SortOrder,
                    c.ModuleName,
                    c.RequiredPermission,
                    c.IsActive
                }).ToList();

                menuTree.Add(new
                {
                    parent.Id,
                    parent.Title,
                    parent.Route,
                    parent.Icon,
                    parent.SortOrder,
                    parent.ModuleName,
                    parent.RequiredPermission,
                    parent.IsActive,
                    Children = children
                });
            }

            return Ok(new ApiResponse<object> { success = true, isSuccess = true, statusCode = 200, data = menuTree, message = "User navigation tree retrieved" });
        }

        [HttpGet]
        public async Task<IActionResult> GetAllMenus()
        {
            var menus = await _dbContext.MenuItems
                .AsNoTracking()
                .OrderBy(m => m.SortOrder)
                .Select(m => new
                {
                    m.Id,
                    m.ParentMenuId,
                    m.Title,
                    m.Route,
                    m.Icon,
                    m.SortOrder,
                    m.ModuleName,
                    m.RequiredPermission,
                    m.VisibleRolesJson,
                    m.IsActive,
                    m.IsHidden
                })
                .ToListAsync();

            return Ok(new ApiResponse<object> { success = true, isSuccess = true, statusCode = 200, data = menus, message = "All menus retrieved" });
        }

        [HttpPost]
        public async Task<IActionResult> CreateMenu([FromBody] CreateMenuItemDto dto)
        {
            var menuItem = MenuItem.Create(dto.Title, dto.Route, dto.Icon, dto.SortOrder, dto.ModuleName, dto.ParentMenuId, dto.RequiredPermission, dto.VisibleRolesJson);
            _dbContext.MenuItems.Add(menuItem);
            await _dbContext.SaveChangesAsync();

            return Ok(new ApiResponse<MenuItem> { success = true, isSuccess = true, statusCode = 201, data = menuItem, message = "Menu item created" });
        }

        [PATCH("{id:guid}/visibility")]
        public async Task<IActionResult> UpdateMenuVisibility(Guid id, [FromBody] UpdateMenuVisibilityDto dto)
        {
            var menu = await _dbContext.MenuItems.FindAsync(id);
            if (menu == null) return NotFound();

            menu.SetHidden(dto.IsHidden);
            await _dbContext.SaveChangesAsync();
            return Ok(new ApiResponse<object> { success = true, isSuccess = true, statusCode = 200, message = "Menu visibility updated" });
        }

        [DELETE("{id:guid}")]
        public async Task<IActionResult> DeleteMenu(Guid id)
        {
            var menu = await _dbContext.MenuItems.FindAsync(id);
            if (menu == null) return NotFound();

            _dbContext.MenuItems.Remove(menu);
            await _dbContext.SaveChangesAsync();
            return Ok(new ApiResponse<object> { success = true, isSuccess = true, statusCode = 200, message = "Menu deleted" });
        }
    }

    public record CreateMenuItemDto(string Title, string Route, string Icon, int SortOrder, string ModuleName, Guid? ParentMenuId, string? RequiredPermission, string? VisibleRolesJson);
    public record UpdateMenuVisibilityDto(bool IsHidden);
}
