using System;
using System.Collections.Generic;
using System.Linq;
using CampusLifeOS.Domain.Common;
using CampusLifeOS.Domain.Enumerations;
using CampusLifeOS.Domain.Events.TC;

namespace CampusLifeOS.Domain.Entities.TC;

public class TCApplication : AuditableEntity
{
    public string CertificateNumber { get; private set; } = string.Empty;
    public Guid StudentId { get; private set; }
    public string StudentEnrollmentNumber { get; private set; } = string.Empty;
    public string StudentName { get; private set; } = string.Empty;
    public string DepartmentName { get; private set; } = string.Empty;
    public string CourseName { get; private set; } = string.Empty;
    public string AcademicYear { get; private set; } = string.Empty;
    public string ReasonForLeaving { get; private set; } = string.Empty;
    public string CharacterAndConduct { get; private set; } = "Good";
    public DateTime DateOfApplication { get; private set; }
    public DateTime? DateOfIssue { get; private set; }
    public TCStatus Status { get; private set; }
    public string? DigitalSignatureHash { get; private set; }
    public string? VerificationQrCodeUrl { get; private set; }

    private readonly List<TCClearanceStage> _stages = new();
    public IReadOnlyCollection<TCClearanceStage> Stages => _stages.AsReadOnly();

    private readonly List<TCDue> _dues = new();
    public IReadOnlyCollection<TCDue> Dues => _dues.AsReadOnly();

    private readonly List<TCHistoryLog> _historyLogs = new();
    public IReadOnlyCollection<TCHistoryLog> HistoryLogs => _historyLogs.AsReadOnly();

    protected TCApplication() { }

    public static TCApplication Create(
        Guid studentId, 
        string studentEnrollmentNumber, 
        string studentName, 
        string departmentName, 
        string courseName, 
        string academicYear, 
        string reasonForLeaving)
    {
        var application = new TCApplication
        {
            Id = Guid.NewGuid(),
            StudentId = studentId,
            StudentEnrollmentNumber = studentEnrollmentNumber,
            StudentName = studentName,
            DepartmentName = departmentName,
            CourseName = courseName,
            AcademicYear = academicYear,
            ReasonForLeaving = reasonForLeaving,
            DateOfApplication = DateTime.UtcNow,
            Status = TCStatus.Applied
        };

        application.AddHistoryLog("Applied", studentId, studentName, "TC Application Submitted");
        return application;
    }

    public void SetCertificateNumber(string number)
    {
        CertificateNumber = number;
    }

    public void AddStage(TCClearanceStage stage)
    {
        _stages.Add(stage);
    }

    public void AddDue(TCDue due)
    {
        _dues.Add(due);
    }

    private void AddHistoryLog(string action, Guid performedById, string performedByName, string? details = null)
    {
        _historyLogs.Add(TCHistoryLog.Create(Id, action, performedById, performedByName, details));
    }

    public void ClearStage(ClearanceStageType stageType, Guid approverId, string approverName, string? remarks = null)
    {
        var stage = _stages.FirstOrDefault(s => s.StageType == stageType);
        if (stage == null) throw new InvalidOperationException($"Stage {stageType} not found.");

        stage.MarkCleared(approverId, approverName, remarks);
        AddHistoryLog($"{stageType} Cleared", approverId, approverName, remarks);
        CheckAndUpdateOverallStatus();
    }

    public void MarkDueOnStage(ClearanceStageType stageType, string description, decimal amount, Guid markedById, string markedByName)
    {
        var stage = _stages.FirstOrDefault(s => s.StageType == stageType);
        if (stage == null) throw new InvalidOperationException($"Stage {stageType} not found.");

        stage.MarkDue(markedById, markedByName, description);
        
        var due = TCDue.Create(Id, stageType, description, amount, markedById, markedByName);
        _dues.Add(due);

        Status = TCStatus.DuesPending;
        AddHistoryLog($"{stageType} Due Marked", markedById, markedByName, $"{description} (Amount: {amount})");
    }

    public void ResolveDue(Guid dueId, Guid resolvedById, string resolvedByName, string? remarks = null)
    {
        var due = _dues.FirstOrDefault(d => d.Id == dueId);
        if (due == null) throw new InvalidOperationException($"Due {dueId} not found.");

        due.Resolve(resolvedById, resolvedByName, remarks);
        AddHistoryLog("Due Resolved", resolvedById, resolvedByName, remarks ?? $"Resolved due for {due.StageType}");
        CheckAndUpdateOverallStatus();
    }

    public void CheckAndUpdateOverallStatus()
    {
        if (Status == TCStatus.Issued || Status == TCStatus.Cancelled) return;

        if (_dues.Any(d => !d.IsResolved))
        {
            Status = TCStatus.DuesPending;
            return;
        }

        if (_stages.All(s => s.Status == StageStatus.Cleared || s.Status == StageStatus.Bypassed))
        {
            Status = TCStatus.ClearanceCompleted;
            return;
        }

        Status = TCStatus.InClearance;
    }

    public void IssueCertificate(string digitalSignatureHash, string? qrCodeUrl)
    {
        if (Status != TCStatus.ClearanceCompleted && Status != TCStatus.Approved)
            throw new InvalidOperationException("Cannot issue certificate. Clearance is not completed.");

        DigitalSignatureHash = digitalSignatureHash;
        VerificationQrCodeUrl = qrCodeUrl;
        DateOfIssue = DateTime.UtcNow;
        Status = TCStatus.Issued;

        AddDomainEvent(new TCCertificateIssuedDomainEvent(Id, CertificateNumber, string.Empty));
    }

    public void CancelApplication(string reason)
    {
        Status = TCStatus.Cancelled;
        // Logic for tracking cancel reason...
    }
}
