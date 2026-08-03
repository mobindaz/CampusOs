using CampusLifeOS.Domain.Entities.TC;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace CampusLifeOS.Infrastructure.Persistence.Configurations.TC;

public class TCWorkflowConfigConfiguration : IEntityTypeConfiguration<TCWorkflowConfig>
{
    public void Configure(EntityTypeBuilder<TCWorkflowConfig> builder)
    {
        builder.ToTable("tc_workflow_configs");
        builder.HasKey(x => x.Id);
        
        builder.HasQueryFilter(x => !x.IsDeleted);
    }
}
