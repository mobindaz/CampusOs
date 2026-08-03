using System;
using CampusLifeOS.Domain.Common;
using CampusLifeOS.Domain.Enumerations;

namespace CampusLifeOS.Domain.Entities.Exams;

public class ExamResult : AuditableEntity
{
    public Guid ExamId { get; private set; }
    public Exam Exam { get; private set; } = null!;
    public string ExamTitle { get; private set; } = null!;
    public Guid StudentId { get; private set; }
    public string StudentEnrollmentNumber { get; private set; } = null!;
    public string StudentName { get; private set; } = null!;
    public decimal MarksObtained { get; private set; }
    public decimal MaxMarks { get; private set; }
    public decimal Percentage { get; private set; }
    public Grade Grade { get; private set; }
    public bool IsPassed { get; private set; }
    public string? Remarks { get; private set; }

    protected ExamResult() { }

    public static ExamResult Create(
        Guid examId, 
        string examTitle, 
        Guid studentId, 
        string studentEnrollmentNumber, 
        string studentName, 
        decimal marksObtained, 
        decimal maxMarks, 
        decimal passingMarks, 
        string? remarks = null)
    {
        var result = new ExamResult
        {
            Id = Guid.NewGuid(),
            ExamId = examId,
            ExamTitle = examTitle,
            StudentId = studentId,
            StudentEnrollmentNumber = studentEnrollmentNumber,
            StudentName = studentName
        };

        result.UpdateMarks(marksObtained, maxMarks, passingMarks, remarks);
        return result;
    }

    public void UpdateMarks(decimal marksObtained, decimal maxMarks, decimal passingMarks, string? remarks = null)
    {
        MarksObtained = marksObtained;
        MaxMarks = maxMarks;
        Remarks = remarks;
        
        Percentage = maxMarks > 0 ? (marksObtained / maxMarks) * 100 : 0;
        IsPassed = marksObtained >= passingMarks;
        
        Grade = Percentage switch
        {
            >= 90 => Grade.APlus,
            >= 80 => Grade.A,
            >= 70 => Grade.BPlus,
            >= 60 => Grade.B,
            >= 50 => Grade.C,
            >= 40 => Grade.D,
            _ => Grade.F
        };
    }
}
