using System.Collections.Generic;
using CampusLifeOS.Domain.Common;

namespace CampusLifeOS.Domain.Entities.Identity
{
    public class Permission : BaseEntity
    {
        public string Module { get; set; } = string.Empty;
        public string Action { get; set; } = string.Empty;
        public string? Description { get; set; }

        public string Name => $"{Module}.{Action}";

        public ICollection<RolePermission> RolePermissions { get; private set; } = new List<RolePermission>();
    }
}
