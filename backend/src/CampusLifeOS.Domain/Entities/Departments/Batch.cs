using System;
using CampusLifeOS.Domain.Common;

namespace CampusLifeOS.Domain.Entities.Departments
{
    public class Batch : AuditableEntity
    {
        public Guid ProgramId { get; private set; }
        public virtual CourseProgram? Program { get; private set; }
        public string BatchName { get; private set; } = string.Empty; // e.g. "Batch 2024-2028"
        public int StartYear { get; private set; }
        public int EndYear { get; private set; }
        public bool IsActive { get; private set; } = true;

        private Batch() { }

        public static Batch Create(Guid programId, string batchName, int startYear, int endYear)
        {
            return new Batch
            {
                Id = Guid.NewGuid(),
                ProgramId = programId,
                BatchName = batchName,
                StartYear = startYear,
                EndYear = endYear,
                IsActive = true
            };
        }

        public void Update(string batchName, int startYear, int endYear, bool isActive)
        {
            BatchName = batchName;
            StartYear = startYear;
            EndYear = endYear;
            IsActive = isActive;
        }
    }
}
