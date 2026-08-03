using CampusLifeOS.Domain.Entities.TransferCertificate;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace CampusLifeOS.Infrastructure.Persistence.Configurations.TransferCertificate;

/// <summary>
/// EF Core configuration for the TcWorkflowTemplate entity.
/// </summary>
public class TcWorkflowTemplateConfiguration : IEntityTypeConfiguration<TcWorkflowTemplate>
{
    public void Configure(EntityTypeBuilder<TcWorkflowTemplate> builder)
    {
        builder.ToTable("tc_workflow_templates");

        builder.HasKey(x => x.Id);

        builder.Property(x => x.TemplateName)
            .HasMaxLength(200)
            .IsRequired();

        builder.Property(x => x.Description)
            .HasMaxLength(2000);

        builder.HasMany(x => x.Steps)
            .WithOne(x => x.WorkflowTemplate)
            .HasForeignKey(x => x.WorkflowTemplateId)
            .OnDelete(DeleteBehavior.Cascade);

        builder.HasQueryFilter(x => !x.IsDeleted);
    }
}
