using System;
using CampusLifeOS.Domain.Common;

namespace CampusLifeOS.Domain.Entities.Departments
{
    public class Semester : AuditableEntity
    {
        public Guid AcademicYearId { get; private set; }
        public virtual AcademicYear? AcademicYear { get; private set; }
        public Guid ProgramId { get; private set; }
        public virtual CourseProgram? Program { get; private set; }
        public int SemesterNumber { get; private set; }
        public string Name { get; private set; } = string.Empty; // e.g. "Semester 1"
        public DateTime StartDate { get; private set; }
        public DateTime EndDate { get; private set; }
        public bool IsActive { get; private set; } = true;

        private Semester() { }

        public static Semester Create(Guid academicYearId, Guid programId, int semesterNumber, string name, DateTime startDate, DateTime endDate)
        {
            return new Semester
            {
                Id = Guid.NewGuid(),
                AcademicYearId = academicYearId,
                ProgramId = programId,
                SemesterNumber = semesterNumber,
                Name = name,
                StartDate = startDate,
                EndDate = endDate,
                IsActive = true
            };
        }

        public void Update(int semesterNumber, string name, DateTime startDate, DateTime endDate, bool isActive)
        {
            SemesterNumber = semesterNumber;
            Name = name;
            StartDate = startDate;
            EndDate = endDate;
            IsActive = isActive;
        }
    }
}
