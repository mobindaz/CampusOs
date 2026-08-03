using CampusLifeOS.Domain.Entities.TC;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace CampusLifeOS.Infrastructure.Persistence.Configurations.TC;

public class TCApplicationConfiguration : IEntityTypeConfiguration<TCApplication>
{
    public void Configure(EntityTypeBuilder<TCApplication> builder)
    {
        builder.ToTable("tc_applications");
        builder.HasKey(x => x.Id);

        builder.HasIndex(x => x.CertificateNumber).IsUnique();
        builder.HasIndex(x => x.Status);
        builder.HasIndex(x => x.StudentId);

        builder.HasMany(x => x.Stages)
            .WithOne(x => x.TCApplication)
            .HasForeignKey(x => x.TCApplicationId)
            .OnDelete(DeleteBehavior.Cascade);

        builder.HasMany(x => x.Dues)
            .WithOne(x => x.TCApplication)
            .HasForeignKey(x => x.TCApplicationId)
            .OnDelete(DeleteBehavior.Cascade);

        builder.HasQueryFilter(x => !x.IsDeleted);
    }
}
