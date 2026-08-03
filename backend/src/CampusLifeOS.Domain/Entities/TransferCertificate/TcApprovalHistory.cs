using System;
using CampusLifeOS.Domain.Common;
using CampusLifeOS.Domain.Enumerations;

namespace CampusLifeOS.Domain.Entities.TransferCertificate;

public class TcApprovalHistory : BaseEntity
{
    public Guid ApplicationId { get; private set; }
    public TcApplication TcApplication { get; private set; } = null!;
    public int? StepOrder { get; private set; }
    public string? StepName { get; private set; }
    public TcApprovalAction Action { get; private set; }
    public Guid ActionByUserId { get; private set; }
    public string ActionByName { get; private set; } = string.Empty;
    public string? ActionByRole { get; private set; }
    public string? Remarks { get; private set; }
    public DateTime ActionAt { get; private set; }
    public string? IpAddress { get; private set; }

    private TcApprovalHistory() { }

    public static TcApprovalHistory Create(Guid applicationId, TcApprovalAction action, Guid actionByUserId, string actionByName, int? stepOrder = null, string? stepName = null, string? actionByRole = null, string? remarks = null, string? ipAddress = null)
    {
        return new TcApprovalHistory
        {
            Id = Guid.NewGuid(),
            ApplicationId = applicationId,
            Action = action,
            ActionByUserId = actionByUserId,
            ActionByName = actionByName,
            StepOrder = stepOrder,
            StepName = stepName,
            ActionByRole = actionByRole,
            Remarks = remarks,
            IpAddress = ipAddress,
            ActionAt = DateTime.UtcNow
        };
    }
}
