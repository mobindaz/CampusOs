using CampusLifeOS.Domain.Entities.Departments;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace CampusLifeOS.Infrastructure.Persistence.Configurations.Departments;

public class CourseProgramConfiguration : IEntityTypeConfiguration<CourseProgram>
{
    public void Configure(EntityTypeBuilder<CourseProgram> builder)
    {
        builder.ToTable("course_programs");

        builder.HasKey(p => p.Id);

        builder.HasIndex(p => p.ProgramCode).IsUnique();

        builder.Property(p => p.ProgramCode).IsRequired().HasMaxLength(20);
        builder.Property(p => p.ProgramName).IsRequired().HasMaxLength(255);
        builder.Property(p => p.DepartmentName).IsRequired().HasMaxLength(255);

        builder.HasQueryFilter(p => !p.IsDeleted);
    }
}
