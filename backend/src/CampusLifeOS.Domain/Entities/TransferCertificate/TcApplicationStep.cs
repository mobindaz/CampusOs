using System;
using CampusLifeOS.Domain.Common;
using CampusLifeOS.Domain.Enumerations;

namespace CampusLifeOS.Domain.Entities.TransferCertificate;

public class TcApplicationStep : BaseEntity
{
    public Guid ApplicationId { get; private set; }
    public TcApplication TcApplication { get; private set; } = null!;
    public int StepOrder { get; private set; }
    public TcStepType StepType { get; private set; }
    public string StepName { get; private set; } = string.Empty;
    public TcStepStatus Status { get; private set; }
    public bool IsMandatory { get; private set; }
    public Guid? AssignedToUserId { get; private set; }
    public string? AssignedToName { get; private set; }
    public Guid? ApprovedByUserId { get; private set; }
    public string? ApprovedByName { get; private set; }
    public DateTime? ApprovedAt { get; private set; }
    public Guid? RejectedByUserId { get; private set; }
    public string? RejectedByName { get; private set; }
    public DateTime? RejectedAt { get; private set; }
    public string? RejectionReason { get; private set; }
    public Guid? SkippedByUserId { get; private set; }
    public string? SkippedByName { get; private set; }
    public DateTime? SkippedAt { get; private set; }
    public string? SkipReason { get; private set; }
    public string? Remarks { get; private set; }
    public DateTime? DueDate { get; private set; }

    private TcApplicationStep() { }

    public static TcApplicationStep Create(Guid applicationId, int stepOrder, TcStepType stepType, string stepName, bool isMandatory, DateTime? dueDate = null)
    {
        return new TcApplicationStep
        {
            Id = Guid.NewGuid(),
            ApplicationId = applicationId,
            StepOrder = stepOrder,
            StepType = stepType,
            StepName = stepName,
            IsMandatory = isMandatory,
            DueDate = dueDate,
            Status = TcStepStatus.Pending
        };
    }

    public void Approve(Guid userId, string userName, string? remarks = null) { }
    public void Reject(Guid userId, string userName, string reason) { }
    public void Skip(Guid userId, string userName, string reason) { }
    public void MarkInReview(Guid userId, string userName) { }
    public void MarkNotApplicable() { }
}
