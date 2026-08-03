using System;
using CampusLifeOS.Domain.Common;

namespace CampusLifeOS.Domain.Entities.Teachers;

public class TeacherSubject : BaseEntity
{
    public Guid TeacherId { get; private set; }
    public Teacher Teacher { get; private set; } = null!;
    
    public Guid SubjectId { get; private set; }
    public string SubjectCode { get; private set; } = string.Empty;
    public string SubjectName { get; private set; } = string.Empty;
    public int Semester { get; private set; }
    public string AcademicYear { get; private set; } = string.Empty;

    private TeacherSubject() { } // EF Core

    public static TeacherSubject Create(Guid teacherId, Guid subjectId, string subjectCode, string subjectName, int semester, string academicYear)
    {
        return new TeacherSubject
        {
            Id = Guid.NewGuid(),
            TeacherId = teacherId,
            SubjectId = subjectId,
            SubjectCode = subjectCode,
            SubjectName = subjectName,
            Semester = semester,
            AcademicYear = academicYear
        };
    }
}
