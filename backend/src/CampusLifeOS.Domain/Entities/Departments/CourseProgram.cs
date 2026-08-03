using System;
using CampusLifeOS.Domain.Common;
using CampusLifeOS.Domain.Enumerations;
using CampusLifeOS.Domain.Events.Departments;

namespace CampusLifeOS.Domain.Entities.Departments;

public class CourseProgram : AuditableEntity
{
    public Guid DepartmentId { get; private set; }
    public Department Department { get; private set; } = null!;
    public string DepartmentName { get; private set; }
    public string ProgramCode { get; private set; }
    public string ProgramName { get; private set; }
    public DegreeLevel DegreeLevel { get; private set; }
    public int DurationYears { get; private set; }
    public int TotalSemesters { get; private set; }
    public int TotalCredits { get; private set; }
    public DepartmentStatus Status { get; private set; }

    private CourseProgram()
    {
        DepartmentName = string.Empty;
        ProgramCode = string.Empty;
        ProgramName = string.Empty;
    }

    public static CourseProgram Create(
        Guid departmentId,
        string departmentName,
        string programCode,
        string programName,
        DegreeLevel degreeLevel,
        int durationYears,
        int totalSemesters,
        int totalCredits)
    {
        var program = new CourseProgram
        {
            Id = Guid.NewGuid(),
            DepartmentId = departmentId,
            DepartmentName = departmentName,
            ProgramCode = programCode,
            ProgramName = programName,
            DegreeLevel = degreeLevel,
            DurationYears = durationYears,
            TotalSemesters = totalSemesters,
            TotalCredits = totalCredits,
            Status = DepartmentStatus.Active
        };

        program.DomainEvents.Add(new CourseProgramAddedDomainEvent(program.Id, program.ProgramCode, program.ProgramName));

        return program;
    }

    public void Update(
        string programName,
        DegreeLevel degreeLevel,
        int durationYears,
        int totalSemesters,
        int totalCredits,
        DepartmentStatus status)
    {
        ProgramName = programName;
        DegreeLevel = degreeLevel;
        DurationYears = durationYears;
        TotalSemesters = totalSemesters;
        TotalCredits = totalCredits;
        Status = status;
    }
}
