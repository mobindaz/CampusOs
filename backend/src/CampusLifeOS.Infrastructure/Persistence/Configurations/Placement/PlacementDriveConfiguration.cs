using CampusLifeOS.Domain.Entities.Placement;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace CampusLifeOS.Infrastructure.Persistence.Configurations.Placement;

public class PlacementDriveConfiguration : IEntityTypeConfiguration<PlacementDrive>
{
    public void Configure(EntityTypeBuilder<PlacementDrive> builder)
    {
        builder.ToTable("placement_drives");
        builder.HasKey(x => x.Id);
        builder.HasOne(x => x.Company).WithMany(c => c.Drives).HasForeignKey(x => x.CompanyId);
        builder.Property(x => x.Title).IsRequired().HasMaxLength(255);
        builder.Property(x => x.CTC).HasColumnType("decimal(18,2)");
        builder.Property(x => x.MinimumCGPA).HasColumnType("decimal(4,2)");
        builder.HasIndex(x => x.Status);
        builder.HasIndex(x => x.DriveDate);
        builder.HasIndex(x => x.CTC);
        builder.HasQueryFilter(x => !x.IsDeleted);
    }
}
