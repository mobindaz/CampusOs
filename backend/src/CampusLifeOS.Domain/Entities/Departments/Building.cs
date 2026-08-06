using System;
using System.Collections.Generic;
using CampusLifeOS.Domain.Common;

namespace CampusLifeOS.Domain.Entities.Departments
{
    public class Building : AuditableEntity
    {
        public Guid? CollegeId { get; private set; }
        public virtual College? College { get; private set; }
        public string Name { get; private set; } = string.Empty;
        public string Code { get; private set; } = string.Empty;
        public int FloorsCount { get; private set; } = 1;
        public bool IsActive { get; private set; } = true;
        public virtual ICollection<Classroom> Classrooms { get; private set; } = new List<Classroom>();

        private Building() { }

        public static Building Create(string name, string code, int floorsCount = 1, Guid? collegeId = null)
        {
            return new Building
            {
                Id = Guid.NewGuid(),
                Name = name,
                Code = code.ToUpperInvariant(),
                FloorsCount = floorsCount,
                CollegeId = collegeId,
                IsActive = true
            };
        }

        public void Update(string name, string code, int floorsCount, Guid? collegeId, bool isActive)
        {
            Name = name;
            Code = code.ToUpperInvariant();
            FloorsCount = floorsCount;
            CollegeId = collegeId;
            IsActive = isActive;
        }
    }
}
