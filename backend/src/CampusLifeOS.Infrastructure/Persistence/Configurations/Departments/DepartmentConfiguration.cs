using CampusLifeOS.Domain.Entities.Departments;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace CampusLifeOS.Infrastructure.Persistence.Configurations.Departments;

public class DepartmentConfiguration : IEntityTypeConfiguration<Department>
{
    public void Configure(EntityTypeBuilder<Department> builder)
    {
        builder.ToTable("departments");

        builder.HasKey(d => d.Id);

        builder.HasIndex(d => d.Code).IsUnique();
        builder.HasIndex(d => d.Status);

        builder.Property(d => d.Code).IsRequired().HasMaxLength(10);
        builder.Property(d => d.Name).IsRequired().HasMaxLength(255);
        builder.Property(d => d.Description).HasMaxLength(1000);
        builder.Property(d => d.ContactEmail).IsRequired().HasMaxLength(255);
        builder.Property(d => d.ContactPhone).HasMaxLength(20);
        builder.Property(d => d.BuildingName).IsRequired().HasMaxLength(100);
        builder.Property(d => d.RoomNumber).HasMaxLength(50);
        
        builder.HasQueryFilter(d => !d.IsDeleted);

        builder.HasMany(d => d.Programs)
            .WithOne(p => p.Department)
            .HasForeignKey(p => p.DepartmentId)
            .OnDelete(DeleteBehavior.Restrict);
    }
}
