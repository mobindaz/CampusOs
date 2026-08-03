using System;
using System.Collections.Generic;
using CampusLifeOS.Domain.Common;

namespace CampusLifeOS.Domain.Entities.Identity
{
    public class Role : BaseEntity
    {
        public string Name { get; private set; } = string.Empty;
        public string? Description { get; private set; }
        public bool IsSystem { get; private set; }

        public ICollection<User> Users { get; private set; } = new List<User>();
        public ICollection<RolePermission> RolePermissions { get; private set; } = new List<RolePermission>();

        protected Role() { } // EF Core

        public static Role Create(string name, string? description, bool isSystem)
        {
            return new Role
            {
                Name = name,
                Description = description,
                IsSystem = isSystem
            };
        }
    }
}
