namespace CampusLifeOS.Domain.Enumerations;

/// <summary>
/// Represents the type of session for which attendance is being marked.
/// </summary>
public enum AttendanceType
{
    ClassLecture = 1,
    LabSession = 2,
    Event = 3,
    Exam = 4,
    DailyGeneral = 5
}
