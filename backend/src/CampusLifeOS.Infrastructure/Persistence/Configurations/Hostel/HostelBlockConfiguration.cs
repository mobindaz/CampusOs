using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using CampusLifeOS.Domain.Entities.Hostel;

namespace CampusLifeOS.Infrastructure.Persistence.Configurations.Hostel;

public class HostelBlockConfiguration : IEntityTypeConfiguration<HostelBlock>
{
    public void Configure(EntityTypeBuilder<HostelBlock> builder)
    {
        builder.ToTable("hostel_blocks");
        builder.HasKey(x => x.Id);
        builder.HasIndex(x => x.BlockCode).IsUnique();
        builder.HasQueryFilter(x => !x.IsDeleted);
        builder.HasMany(x => x.Rooms).WithOne(x => x.HostelBlock).HasForeignKey(x => x.HostelBlockId);
    }
}
