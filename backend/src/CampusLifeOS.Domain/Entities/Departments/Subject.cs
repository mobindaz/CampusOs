using System;
using CampusLifeOS.Domain.Common;

namespace CampusLifeOS.Domain.Entities.Departments
{
    public class Subject : AuditableEntity
    {
        public Guid DepartmentId { get; private set; }
        public virtual Department? Department { get; private set; }
        public Guid ProgramId { get; private set; }
        public virtual CourseProgram? Program { get; private set; }
        public Guid? SemesterId { get; private set; }
        public virtual Semester? Semester { get; private set; }
        public string SubjectName { get; private set; } = string.Empty;
        public string Code { get; private set; } = string.Empty;
        public int Credits { get; private set; } = 3;
        public string SubjectType { get; private set; } = "Core"; // Core, Elective, Lab, Seminar
        public bool IsActive { get; private set; } = true;

        private Subject() { }

        public static Subject Create(Guid departmentId, Guid programId, string subjectName, string code, int credits = 3, string subjectType = "Core", Guid? semesterId = null)
        {
            return new Subject
            {
                Id = Guid.NewGuid(),
                DepartmentId = departmentId,
                ProgramId = programId,
                SubjectName = subjectName,
                Code = code.ToUpperInvariant(),
                Credits = credits,
                SubjectType = subjectType,
                SemesterId = semesterId,
                IsActive = true
            };
        }

        public void Update(string subjectName, string code, int credits, string subjectType, Guid? semesterId, bool isActive)
        {
            SubjectName = subjectName;
            Code = code.ToUpperInvariant();
            Credits = credits;
            SubjectType = subjectType;
            SemesterId = semesterId;
            IsActive = isActive;
        }
    }
}
