using System;

namespace CampusLifeOS.Domain.Common
{
    public abstract class AuditableEntity : BaseEntity
    {
        public bool IsDeleted { get; private set; } = false;
        public DateTime? DeletedAt { get; private set; }
        public Guid? DeletedBy { get; private set; }

        public void SoftDelete(Guid? deletedBy = null)
        {
            IsDeleted = true;
            DeletedAt = DateTime.UtcNow;
            DeletedBy = deletedBy;
        }
    }
}
