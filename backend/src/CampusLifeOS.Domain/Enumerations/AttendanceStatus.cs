namespace CampusLifeOS.Domain.Enumerations;

/// <summary>
/// Represents the status of a student's attendance.
/// </summary>
public enum AttendanceStatus
{
    Present = 1,
    Absent = 2,
    Late = 3,
    HalfDay = 4,
    Excused = 5,
    OnLeave = 6
}
