using CampusLifeOS.Domain.Entities.Transport;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace CampusLifeOS.Infrastructure.Persistence.Configurations.Transport;

public class BusPassConfiguration : IEntityTypeConfiguration<BusPass>
{
    public void Configure(EntityTypeBuilder<BusPass> builder)
    {
        builder.ToTable("bus_passes");

        builder.HasKey(x => x.Id);
        
        builder.HasQueryFilter(x => !x.IsDeleted);

        builder.HasIndex(x => x.PassNumber).IsUnique();
        builder.HasIndex(x => x.StudentId);
        builder.HasIndex(x => x.Status);

        builder.Property(x => x.PassNumber).IsRequired().HasMaxLength(50);
        builder.Property(x => x.StudentName).IsRequired().HasMaxLength(200);
        builder.Property(x => x.StudentEnrollmentNumber).IsRequired().HasMaxLength(50);
        builder.Property(x => x.AmountPaid).HasColumnType("decimal(18,2)");
    }
}
