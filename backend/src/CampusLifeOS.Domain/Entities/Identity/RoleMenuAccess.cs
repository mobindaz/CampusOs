using System;
using CampusLifeOS.Domain.Common;

namespace CampusLifeOS.Domain.Entities.Identity
{
    public class RoleMenuAccess : BaseEntity
    {
        public Guid RoleId { get; private set; }
        public virtual Role? Role { get; private set; }
        public Guid MenuItemId { get; private set; }
        public virtual MenuItem? MenuItem { get; private set; }

        private RoleMenuAccess() { }

        public static RoleMenuAccess Create(Guid roleId, Guid menuItemId)
        {
            return new RoleMenuAccess
            {
                Id = Guid.NewGuid(),
                RoleId = roleId,
                MenuItemId = menuItemId
            };
        }
    }
}
