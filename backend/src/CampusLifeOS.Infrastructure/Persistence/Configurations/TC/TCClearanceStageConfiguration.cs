using CampusLifeOS.Domain.Entities.TC;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace CampusLifeOS.Infrastructure.Persistence.Configurations.TC;

public class TCClearanceStageConfiguration : IEntityTypeConfiguration<TCClearanceStage>
{
    public void Configure(EntityTypeBuilder<TCClearanceStage> builder)
    {
        builder.ToTable("tc_clearance_stages");
        builder.HasKey(x => x.Id);
    }
}
