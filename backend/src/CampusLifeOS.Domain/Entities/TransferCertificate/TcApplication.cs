using System;
using System.Collections.Generic;
using CampusLifeOS.Domain.Common;
using CampusLifeOS.Domain.Enumerations;

namespace CampusLifeOS.Domain.Entities.TransferCertificate;

public class TcApplication : AuditableEntity
{
    public string ApplicationNumber { get; private set; } = string.Empty;
    public Guid StudentId { get; private set; }
    public string StudentName { get; private set; } = string.Empty;
    public string StudentEnrollmentNumber { get; private set; } = string.Empty;
    public string StudentEmail { get; private set; } = string.Empty;
    public string StudentDepartment { get; private set; } = string.Empty;
    public string StudentProgram { get; private set; } = string.Empty;
    public DateOnly AdmissionDate { get; private set; }
    public DateOnly LastAttendanceDate { get; private set; }
    public string ReasonForLeaving { get; private set; } = string.Empty;
    public TcApplicationStatus Status { get; private set; }
    public Guid WorkflowTemplateId { get; private set; }
    public string WorkflowTemplateName { get; private set; } = string.Empty;
    public int CurrentStepOrder { get; private set; }
    public string CurrentStepName { get; private set; } = string.Empty;
    public DateTime AppliedAt { get; private set; }
    public DateTime? CompletedAt { get; private set; }
    public Guid? CertificateId { get; private set; }
    public string? Remarks { get; private set; }

    private readonly List<TcApplicationStep> _steps = new();
    public IReadOnlyCollection<TcApplicationStep> Steps => _steps.AsReadOnly();

    private readonly List<TcApprovalHistory> _approvalHistory = new();
    public IReadOnlyCollection<TcApprovalHistory> ApprovalHistory => _approvalHistory.AsReadOnly();

    private TcApplication() { }

    public static TcApplication Create(Guid studentId, string studentName, string enrollmentNumber, string email, string department, string program, DateOnly admissionDate, DateOnly lastAttendanceDate, string reasonForLeaving, Guid workflowTemplateId, string workflowTemplateName)
    {
        return new TcApplication
        {
            Id = Guid.NewGuid(),
            StudentId = studentId,
            StudentName = studentName,
            StudentEnrollmentNumber = enrollmentNumber,
            StudentEmail = email,
            StudentDepartment = department,
            StudentProgram = program,
            AdmissionDate = admissionDate,
            LastAttendanceDate = lastAttendanceDate,
            ReasonForLeaving = reasonForLeaving,
            WorkflowTemplateId = workflowTemplateId,
            WorkflowTemplateName = workflowTemplateName,
            Status = TcApplicationStatus.Applied,
            AppliedAt = DateTime.UtcNow
        };
    }

    public void SetApplicationNumber(string number)
    {
        ApplicationNumber = number;
    }

    public void MoveToNextStep() { }
    public void ApproveCurrentStep(Guid approverUserId, string approverName, string? remarks = null) { }
    public void RejectCurrentStep(Guid approverUserId, string approverName, string reason) { }
    public void SkipCurrentStep(Guid approverUserId, string approverName, string reason) { }
    public void Cancel(Guid userId, string reason) { }
    public void Reopen(Guid userId, string reason) { }
    public void MarkCertificateGenerated(Guid certificateId) { }
    public void MarkCompleted() { }
    public bool IsAllStepsCompleted() => true;
    public decimal GetProgressPercentage() => 100m;
}
