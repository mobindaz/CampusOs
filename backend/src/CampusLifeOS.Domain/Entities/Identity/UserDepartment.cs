using System;
using CampusLifeOS.Domain.Common;
using CampusLifeOS.Domain.Entities.Departments;

namespace CampusLifeOS.Domain.Entities.Identity
{
    public class UserDepartment : BaseEntity
    {
        public Guid UserId { get; private set; }
        public virtual User? User { get; private set; }
        public Guid DepartmentId { get; private set; }
        public virtual Department? Department { get; private set; }
        public bool IsPrimary { get; private set; } = false;

        private UserDepartment() { }

        public static UserDepartment Create(Guid userId, Guid departmentId, bool isPrimary = false)
        {
            return new UserDepartment
            {
                Id = Guid.NewGuid(),
                UserId = userId,
                DepartmentId = departmentId,
                IsPrimary = isPrimary
            };
        }
    }
}
