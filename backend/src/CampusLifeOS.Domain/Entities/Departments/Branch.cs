using System;
using CampusLifeOS.Domain.Common;

namespace CampusLifeOS.Domain.Entities.Departments
{
    public class Branch : AuditableEntity
    {
        public Guid ProgramId { get; private set; }
        public virtual CourseProgram? Program { get; private set; }
        public string Name { get; private set; } = string.Empty;
        public string Code { get; private set; } = string.Empty;
        public string? Description { get; private set; }
        public bool IsActive { get; private set; } = true;

        private Branch() { }

        public static Branch Create(Guid programId, string name, string code, string? description = null)
        {
            return new Branch
            {
                Id = Guid.NewGuid(),
                ProgramId = programId,
                Name = name,
                Code = code.ToUpperInvariant(),
                Description = description,
                IsActive = true
            };
        }

        public void Update(string name, string code, string? description, bool isActive)
        {
            Name = name;
            Code = code.ToUpperInvariant();
            Description = description;
            IsActive = isActive;
        }
    }
}
