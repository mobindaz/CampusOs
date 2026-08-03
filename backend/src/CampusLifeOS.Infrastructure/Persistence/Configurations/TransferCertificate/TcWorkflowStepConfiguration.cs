using CampusLifeOS.Domain.Entities.TransferCertificate;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace CampusLifeOS.Infrastructure.Persistence.Configurations.TransferCertificate;

/// <summary>
/// EF Core configuration for the TcWorkflowStep entity.
/// </summary>
public class TcWorkflowStepConfiguration : IEntityTypeConfiguration<TcWorkflowStep>
{
    public void Configure(EntityTypeBuilder<TcWorkflowStep> builder)
    {
        builder.ToTable("tc_workflow_steps");

        builder.HasKey(x => x.Id);

        builder.Property(x => x.StepName)
            .HasMaxLength(200)
            .IsRequired();

        builder.Property(x => x.RequiredRoleOrPermission)
            .HasMaxLength(100);

        builder.HasIndex(x => new { x.WorkflowTemplateId, x.StepOrder });
    }
}
