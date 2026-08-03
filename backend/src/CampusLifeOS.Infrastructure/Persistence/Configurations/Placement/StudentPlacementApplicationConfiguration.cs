using CampusLifeOS.Domain.Entities.Placement;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace CampusLifeOS.Infrastructure.Persistence.Configurations.Placement;

public class StudentPlacementApplicationConfiguration : IEntityTypeConfiguration<StudentPlacementApplication>
{
    public void Configure(EntityTypeBuilder<StudentPlacementApplication> builder)
    {
        builder.ToTable("student_placement_applications");
        builder.HasKey(x => x.Id);
        builder.HasOne(x => x.PlacementDrive).WithMany(d => d.Applications).HasForeignKey(x => x.PlacementDriveId);
        builder.Property(x => x.StudentCGPA).HasColumnType("decimal(4,2)");
        builder.Property(x => x.SelectedCTC).HasColumnType("decimal(18,2)");
        builder.HasIndex(x => x.StudentId);
        builder.HasIndex(x => x.Status);
        builder.HasQueryFilter(x => !x.IsDeleted);
    }
}
