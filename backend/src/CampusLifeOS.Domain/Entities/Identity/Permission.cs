using System;
using System.Collections.Generic;
using CampusLifeOS.Domain.Common;

namespace CampusLifeOS.Domain.Entities.Identity
{
    public class Permission : BaseEntity
    {
        public string Module { get; set; } = string.Empty;
        public string Action { get; set; } = string.Empty;
        public string? Description { get; set; }
        public bool IsButtonPermission { get; set; } = false;
        public string Scope { get; set; } = "Global"; // "Global" | "Department" | "Self"

        public string Name => $"{Module}.{Action}";

        public ICollection<RolePermission> RolePermissions { get; private set; } = new List<RolePermission>();

        public Permission() { }

        public static Permission Create(string module, string action, string? description = null, bool isButtonPermission = false, string scope = "Global")
        {
            return new Permission
            {
                Id = Guid.NewGuid(),
                Module = module,
                Action = action,
                Description = description,
                IsButtonPermission = isButtonPermission,
                Scope = scope
            };
        }
    }
}
