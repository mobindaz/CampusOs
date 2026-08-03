using CampusLifeOS.Domain.Entities.TC;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace CampusLifeOS.Infrastructure.Persistence.Configurations.TC;

public class TCDueConfiguration : IEntityTypeConfiguration<TCDue>
{
    public void Configure(EntityTypeBuilder<TCDue> builder)
    {
        builder.ToTable("tc_dues");
        builder.HasKey(x => x.Id);
    }
}
