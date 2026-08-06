using System;
using System.Collections.Generic;
using CampusLifeOS.Domain.Common;
using CampusLifeOS.Domain.Enumerations;
using CampusLifeOS.Domain.Events.Exams;

namespace CampusLifeOS.Domain.Entities.Exams;

public class Exam : AuditableEntity
{
    public string Title { get; private set; } = null!;
    public ExamType ExamType { get; private set; }
    public Guid DepartmentId { get; private set; }
    public string DepartmentName { get; private set; } = null!;
    public Guid CourseId { get; private set; }
    public string CourseCode { get; private set; } = null!;
    public string CourseName { get; private set; } = null!;
    public int Semester { get; private set; }
    public string AcademicYear { get; private set; } = null!;
    public DateOnly ExamDate { get; private set; }
    public TimeOnly StartTime { get; private set; }
    public TimeOnly EndTime { get; private set; }
    public decimal TotalMarks { get; private set; }
    public decimal PassingMarks { get; private set; }
    public int Credits { get; private set; } = 3;
    public bool IsUniversityExam { get; private set; } = false;
    public string? QuestionPaperUrl { get; private set; }
    public string? HallTicketTemplateUrl { get; private set; }
    public string Venue { get; private set; } = null!;
    public ExamStatus Status { get; private set; }
    
    private readonly List<ExamResult> _results = new();
    public IReadOnlyCollection<ExamResult> Results => _results.AsReadOnly();

    protected Exam() { }

    public static Exam Create(
        string title, 
        ExamType examType, 
        Guid departmentId, 
        string departmentName, 
        Guid courseId, 
        string courseCode, 
        string courseName, 
        int semester, 
        string academicYear, 
        DateOnly examDate, 
        TimeOnly startTime, 
        TimeOnly endTime, 
        decimal totalMarks, 
        decimal passingMarks, 
        string venue)
    {
        var exam = new Exam
        {
            Id = Guid.NewGuid(),
            Title = title,
            ExamType = examType,
            DepartmentId = departmentId,
            DepartmentName = departmentName,
            CourseId = courseId,
            CourseCode = courseCode,
            CourseName = courseName,
            Semester = semester,
            AcademicYear = academicYear,
            ExamDate = examDate,
            StartTime = startTime,
            EndTime = endTime,
            TotalMarks = totalMarks,
            PassingMarks = passingMarks,
            Venue = venue,
            Status = ExamStatus.Scheduled
        };

        exam.DomainEvents.Add(new ExamScheduledDomainEvent(exam.Id, exam.Title, exam.CourseCode, exam.ExamDate));
        return exam;
    }

    public void Update(
        string title, 
        ExamType examType, 
        int semester, 
        string academicYear, 
        DateOnly examDate, 
        TimeOnly startTime, 
        TimeOnly endTime, 
        decimal totalMarks, 
        decimal passingMarks, 
        string venue, 
        ExamStatus status)
    {
        Title = title;
        ExamType = examType;
        Semester = semester;
        AcademicYear = academicYear;
        ExamDate = examDate;
        StartTime = startTime;
        EndTime = endTime;
        TotalMarks = totalMarks;
        PassingMarks = passingMarks;
        Venue = venue;
        Status = status;
    }

    public void PublishResults()
    {
        if (Status == ExamStatus.ResultsPublished) return;
        
        Status = ExamStatus.ResultsPublished;
        DomainEvents.Add(new ExamResultsPublishedDomainEvent(Id, Title, _results.Count));
    }

    public void CancelExam()
    {
        if (Status == ExamStatus.Cancelled) return;
        Status = ExamStatus.Cancelled;
    }
}
