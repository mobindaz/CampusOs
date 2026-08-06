using System;
using CampusLifeOS.Domain.Common;

namespace CampusLifeOS.Domain.Entities.Departments
{
    public class Section : AuditableEntity
    {
        public Guid SemesterId { get; private set; }
        public virtual Semester? Semester { get; private set; }
        public Guid? BranchId { get; private set; }
        public virtual Branch? Branch { get; private set; }
        public string SectionName { get; private set; } = string.Empty; // e.g. "Section A"
        public int Capacity { get; private set; } = 60;
        public bool IsActive { get; private set; } = true;

        private Section() { }

        public static Section Create(Guid semesterId, string sectionName, int capacity = 60, Guid? branchId = null)
        {
            return new Section
            {
                Id = Guid.NewGuid(),
                SemesterId = semesterId,
                SectionName = sectionName,
                Capacity = capacity,
                BranchId = branchId,
                IsActive = true
            };
        }

        public void Update(string sectionName, int capacity, Guid? branchId, bool isActive)
        {
            SectionName = sectionName;
            Capacity = capacity;
            BranchId = branchId;
            IsActive = isActive;
        }
    }
}
