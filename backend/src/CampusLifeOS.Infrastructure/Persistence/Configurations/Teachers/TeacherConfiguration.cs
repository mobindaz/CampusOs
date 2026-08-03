using CampusLifeOS.Domain.Entities.Teachers;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace CampusLifeOS.Infrastructure.Persistence.Configurations.Teachers;

public class TeacherConfiguration : IEntityTypeConfiguration<Teacher>
{
    public void Configure(EntityTypeBuilder<Teacher> builder)
    {
        builder.ToTable("teachers");
        
        builder.HasKey(t => t.Id);

        builder.HasIndex(t => t.EmployeeCode).IsUnique();
        builder.HasIndex(t => t.Email).IsUnique();
        builder.HasIndex(t => t.DepartmentId);
        builder.HasIndex(t => t.Status);
        builder.HasIndex(t => t.Designation);

        builder.Property(t => t.EmployeeCode).HasMaxLength(50).IsRequired();
        builder.Property(t => t.FirstName).HasMaxLength(100).IsRequired();
        builder.Property(t => t.LastName).HasMaxLength(100).IsRequired();
        builder.Property(t => t.Email).HasMaxLength(150).IsRequired();
        builder.Property(t => t.PhoneNumber).HasMaxLength(20).IsRequired();

        // Soft delete query filter
        builder.HasQueryFilter(t => !t.IsDeleted);

        builder.HasMany(t => t.Subjects)
            .WithOne(s => s.Teacher)
            .HasForeignKey(s => s.TeacherId)
            .OnDelete(DeleteBehavior.Cascade);

        builder.HasMany(t => t.Documents)
            .WithOne(d => d.Teacher)
            .HasForeignKey(d => d.TeacherId)
            .OnDelete(DeleteBehavior.Cascade);
    }
}
