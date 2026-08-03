using System;
using CampusLifeOS.Domain.Common;

namespace CampusLifeOS.Domain.Entities.TC;

public class TCWorkflowConfig : AuditableEntity
{
    public Guid? DepartmentId { get; private set; }
    public string? DepartmentName { get; private set; }
    public string WorkflowName { get; private set; } = string.Empty;
    public string ActiveStagesJson { get; private set; } = string.Empty;
    public bool IsActive { get; private set; }

    protected TCWorkflowConfig() { }

    public static TCWorkflowConfig Create(string workflowName, string activeStagesJson, Guid? departmentId = null, string? departmentName = null)
    {
        return new TCWorkflowConfig
        {
            Id = Guid.NewGuid(),
            WorkflowName = workflowName,
            ActiveStagesJson = activeStagesJson,
            DepartmentId = departmentId,
            DepartmentName = departmentName,
            IsActive = true
        };
    }

    public void Update(string workflowName, string activeStagesJson)
    {
        WorkflowName = workflowName;
        ActiveStagesJson = activeStagesJson;
    }

    public void Activate()
    {
        IsActive = true;
    }

    public void Deactivate()
    {
        IsActive = false;
    }
}
