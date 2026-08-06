using System;
using CampusLifeOS.Domain.Common;
using CampusLifeOS.Domain.Enumerations;
using CampusLifeOS.Domain.Events.Attendance;

namespace CampusLifeOS.Domain.Entities.Attendance;

/// <summary>
/// Represents an attendance record for a student in a specific session.
/// </summary>
public class AttendanceRecord : AuditableEntity
{
    public Guid StudentId { get; private set; }
    public string StudentEnrollmentNumber { get; private set; } = string.Empty;
    public string StudentName { get; private set; } = string.Empty;
    public Guid DepartmentId { get; private set; }
    public Guid CourseId { get; private set; }
    public string CourseCode { get; private set; } = string.Empty;
    public string CourseName { get; private set; } = string.Empty;
    public string Section { get; private set; } = string.Empty;
    public string AcademicYear { get; private set; } = string.Empty;
    public DateOnly Date { get; private set; }
    public AttendanceStatus Status { get; private set; }
    public AttendanceType Type { get; private set; }
    public Guid MarkedByUserId { get; private set; }
    public string MarkedByName { get; private set; } = string.Empty;
    public Guid? SemesterId { get; private set; }
    public Guid? SubjectId { get; private set; }
    public Guid? TeacherId { get; private set; }
    public string AttendanceMethod { get; private set; } = "Manual"; // "Manual" | "QRCounter" | "BiometricDevice" | "AutoPredicted"
    public string? BiometricDeviceId { get; private set; }
    public bool PredictedShortageWarning { get; private set; } = false;
    public TimeOnly? TimeIn { get; private set; }
    public TimeOnly? TimeOut { get; private set; }

    // Required by EF Core
    protected AttendanceRecord() { }

    private AttendanceRecord(Guid studentId, string studentEnrollmentNumber, string studentName, 
        Guid departmentId, Guid courseId, string courseCode, string courseName, 
        string section, string academicYear, DateOnly date, AttendanceStatus status, 
        AttendanceType type, Guid markedByUserId, string markedByName, 
        string? remarks, TimeOnly? timeIn, TimeOnly? timeOut)
    {
        StudentId = studentId;
        StudentEnrollmentNumber = studentEnrollmentNumber;
        StudentName = studentName;
        DepartmentId = departmentId;
        CourseId = courseId;
        CourseCode = courseCode;
        CourseName = courseName;
        Section = section;
        AcademicYear = academicYear;
        Date = date;
        Status = status;
        Type = type;
        MarkedByUserId = markedByUserId;
        MarkedByName = markedByName;
        Remarks = remarks;
        TimeIn = timeIn;
        TimeOut = timeOut;
    }

    /// <summary>
    /// Creates a new instance of an AttendanceRecord.
    /// </summary>
    public static AttendanceRecord Create(Guid studentId, string studentEnrollmentNumber, string studentName, 
        Guid departmentId, Guid courseId, string courseCode, string courseName, 
        string section, string academicYear, DateOnly date, AttendanceStatus status, 
        AttendanceType type, Guid markedByUserId, string markedByName, 
        string? remarks = null, TimeOnly? timeIn = null, TimeOnly? timeOut = null)
    {
        var record = new AttendanceRecord(studentId, studentEnrollmentNumber, studentName, 
            departmentId, courseId, courseCode, courseName, section, academicYear, 
            date, status, type, markedByUserId, markedByName, remarks, timeIn, timeOut);

        record.AddDomainEvent(new AttendanceMarkedDomainEvent(studentId, courseId, date, status));

        return record;
    }

    /// <summary>
    /// Updates the status of the attendance record.
    /// </summary>
    public void UpdateStatus(AttendanceStatus status, string? remarks = null)
    {
        Status = status;
        
        if (remarks != null)
        {
            Remarks = remarks;
        }
    }
}
