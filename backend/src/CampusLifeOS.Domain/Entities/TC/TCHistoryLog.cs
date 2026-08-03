using System;
using CampusLifeOS.Domain.Common;

namespace CampusLifeOS.Domain.Entities.TC;

public class TCHistoryLog : BaseEntity
{
    public Guid TCApplicationId { get; private set; }
    public string Action { get; private set; } = string.Empty;
    public Guid PerformedByUserId { get; private set; }
    public string PerformedByName { get; private set; } = string.Empty;
    public DateTime Timestamp { get; private set; }
    public string? Details { get; private set; }

    protected TCHistoryLog() { }

    public static TCHistoryLog Create(Guid tcApplicationId, string action, Guid performedById, string performedByName, string? details = null)
    {
        return new TCHistoryLog
        {
            Id = Guid.NewGuid(),
            TCApplicationId = tcApplicationId,
            Action = action,
            PerformedByUserId = performedById,
            PerformedByName = performedByName,
            Timestamp = DateTime.UtcNow,
            Details = details
        };
    }
}
