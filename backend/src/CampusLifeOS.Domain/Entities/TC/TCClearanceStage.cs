using System;
using CampusLifeOS.Domain.Common;
using CampusLifeOS.Domain.Enumerations;

namespace CampusLifeOS.Domain.Entities.TC;

public class TCClearanceStage : BaseEntity
{
    public Guid TCApplicationId { get; private set; }
    public TCApplication TCApplication { get; private set; } = null!;
    
    public ClearanceStageType StageType { get; private set; }
    public string StageName { get; private set; } = string.Empty;
    public int StepOrder { get; private set; }
    public bool IsMandatory { get; private set; }
    public StageStatus Status { get; private set; }
    public Guid? ApproverUserId { get; private set; }
    public string? ApproverName { get; private set; }
    public DateTime? ProcessedAt { get; private set; }
    public string? Remarks { get; private set; }

    protected TCClearanceStage() { }

    public static TCClearanceStage Create(Guid tcApplicationId, ClearanceStageType stageType, string stageName, int stepOrder, bool isMandatory = true)
    {
        return new TCClearanceStage
        {
            Id = Guid.NewGuid(),
            TCApplicationId = tcApplicationId,
            StageType = stageType,
            StageName = stageName,
            StepOrder = stepOrder,
            IsMandatory = isMandatory,
            Status = StageStatus.Pending
        };
    }

    public void MarkCleared(Guid approverId, string approverName, string? remarks = null)
    {
        ApproverUserId = approverId;
        ApproverName = approverName;
        Remarks = remarks;
        ProcessedAt = DateTime.UtcNow;
        Status = StageStatus.Cleared;
    }

    public void MarkDue(Guid approverId, string approverName, string? remarks = null)
    {
        ApproverUserId = approverId;
        ApproverName = approverName;
        Remarks = remarks;
        ProcessedAt = DateTime.UtcNow;
        Status = StageStatus.DueMarked;
    }

    public void Bypass(string? reason = null)
    {
        Remarks = reason;
        ProcessedAt = DateTime.UtcNow;
        Status = StageStatus.Bypassed;
    }
}
