using System;
using CampusLifeOS.Domain.Common;
using CampusLifeOS.Domain.Enumerations;

namespace CampusLifeOS.Domain.Entities.TC;

public class TCDue : BaseEntity
{
    public Guid TCApplicationId { get; private set; }
    public TCApplication TCApplication { get; private set; } = null!;
    
    public ClearanceStageType StageType { get; private set; }
    public string Description { get; private set; } = string.Empty;
    public decimal Amount { get; private set; }
    
    public Guid MarkedByUserId { get; private set; }
    public string MarkedByName { get; private set; } = string.Empty;
    public DateTime MarkedAt { get; private set; }
    
    public bool IsResolved { get; private set; }
    public DateTime? ResolvedAt { get; private set; }
    public Guid? ResolvedByUserId { get; private set; }
    public string? ResolvedByName { get; private set; }
    public string? ResolutionRemarks { get; private set; }

    protected TCDue() { }

    public static TCDue Create(Guid tcApplicationId, ClearanceStageType stageType, string description, decimal amount, Guid markedById, string markedByName)
    {
        return new TCDue
        {
            Id = Guid.NewGuid(),
            TCApplicationId = tcApplicationId,
            StageType = stageType,
            Description = description,
            Amount = amount,
            MarkedByUserId = markedById,
            MarkedByName = markedByName,
            MarkedAt = DateTime.UtcNow,
            IsResolved = false
        };
    }

    public void Resolve(Guid resolvedById, string resolvedByName, string? remarks = null)
    {
        IsResolved = true;
        ResolvedByUserId = resolvedById;
        ResolvedByName = resolvedByName;
        ResolutionRemarks = remarks;
        ResolvedAt = DateTime.UtcNow;
    }
}
