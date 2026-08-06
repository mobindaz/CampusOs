using System;
using System.Collections.Generic;
using CampusLifeOS.Domain.Common;

namespace CampusLifeOS.Domain.Entities.Identity
{
    public class MenuItem : AuditableEntity
    {
        public Guid? ParentMenuId { get; private set; }
        public virtual MenuItem? ParentMenu { get; private set; }
        public virtual ICollection<MenuItem> ChildMenus { get; private set; } = new List<MenuItem>();

        public string Title { get; private set; } = string.Empty;
        public string Route { get; private set; } = string.Empty;
        public string Icon { get; private set; } = "LayoutDashboard";
        public int SortOrder { get; private set; } = 0;
        public string ModuleName { get; private set; } = string.Empty;
        public string? RequiredPermission { get; private set; }
        public string? VisibleRolesJson { get; private set; }
        public bool IsActive { get; private set; } = true;
        public bool IsHidden { get; private set; } = false;

        private MenuItem() { }

        public static MenuItem Create(
            string title,
            string route,
            string icon,
            int sortOrder,
            string moduleName,
            Guid? parentMenuId = null,
            string? requiredPermission = null,
            string? visibleRolesJson = null)
        {
            return new MenuItem
            {
                Id = Guid.NewGuid(),
                Title = title,
                Route = route,
                Icon = icon,
                SortOrder = sortOrder,
                ModuleName = moduleName,
                ParentMenuId = parentMenuId,
                RequiredPermission = requiredPermission,
                VisibleRolesJson = visibleRolesJson,
                IsActive = true,
                IsHidden = false
            };
        }

        public void Update(
            string title,
            string route,
            string icon,
            int sortOrder,
            string moduleName,
            Guid? parentMenuId,
            string? requiredPermission,
            string? visibleRolesJson,
            bool isActive,
            bool isHidden)
        {
            Title = title;
            Route = route;
            Icon = icon;
            SortOrder = sortOrder;
            ModuleName = moduleName;
            ParentMenuId = parentMenuId;
            RequiredPermission = requiredPermission;
            VisibleRolesJson = visibleRolesJson;
            IsActive = isActive;
            IsHidden = isHidden;
        }

        public void SetHidden(bool isHidden)
        {
            IsHidden = isHidden;
        }
    }
}
