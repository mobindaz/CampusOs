using System;
using CampusLifeOS.Domain.Common;

namespace CampusLifeOS.Domain.Entities.Departments
{
    public class AcademicYear : AuditableEntity
    {
        public string YearName { get; private set; } = string.Empty; // e.g. "2025-2026"
        public DateTime StartDate { get; private set; }
        public DateTime EndDate { get; private set; }
        public bool IsCurrent { get; private set; }

        private AcademicYear() { }

        public static AcademicYear Create(string yearName, DateTime startDate, DateTime endDate, bool isCurrent = false)
        {
            return new AcademicYear
            {
                Id = Guid.NewGuid(),
                YearName = yearName,
                StartDate = startDate,
                EndDate = endDate,
                IsCurrent = isCurrent
            };
        }

        public void SetCurrent(bool isCurrent)
        {
            IsCurrent = isCurrent;
        }

        public void Update(string yearName, DateTime startDate, DateTime endDate)
        {
            YearName = yearName;
            StartDate = startDate;
            EndDate = endDate;
        }
    }
}
