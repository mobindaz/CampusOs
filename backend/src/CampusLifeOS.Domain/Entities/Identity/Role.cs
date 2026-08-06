using System;
using System.Collections.Generic;
using CampusLifeOS.Domain.Common;

namespace CampusLifeOS.Domain.Entities.Identity
{
    public class Role : BaseEntity
    {
        public string Name { get; private set; } = string.Empty;
        public string? Description { get; private set; }
        public bool IsSystem { get; private set; } = false;
        public bool IsActive { get; private set; } = true;
        public Guid? ParentRoleId { get; private set; }
        public virtual Role? ParentRole { get; private set; }
        public bool DepartmentScopeAllowed { get; private set; } = true;

        public ICollection<User> Users { get; private set; } = new List<User>();
        public ICollection<RolePermission> RolePermissions { get; private set; } = new List<RolePermission>();
        public ICollection<RoleMenuAccess> RoleMenuAccesses { get; private set; } = new List<RoleMenuAccess>();

        protected Role() { } // EF Core

        public static Role Create(string name, string? description, bool isSystem = false, Guid? parentRoleId = null, bool departmentScopeAllowed = true)
        {
            return new Role
            {
                Id = Guid.NewGuid(),
                Name = name,
                Description = description,
                IsSystem = isSystem,
                IsActive = true,
                ParentRoleId = parentRoleId,
                DepartmentScopeAllowed = departmentScopeAllowed
            };
        }

        public void Update(string name, string? description, bool isActive, bool departmentScopeAllowed)
        {
            if (IsSystem && Name != name)
            {
                // Preserve system role name contract
            }
            else
            {
                Name = name;
            }
            Description = description;
            IsActive = isActive;
            DepartmentScopeAllowed = departmentScopeAllowed;
        }

        public void SetActive(bool isActive)
        {
            if (IsSystem) return; // Prevent disabling system roles
            IsActive = isActive;
        }
    }
}
