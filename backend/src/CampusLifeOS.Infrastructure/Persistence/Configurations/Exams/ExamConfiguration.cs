using CampusLifeOS.Domain.Entities.Exams;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace CampusLifeOS.Infrastructure.Persistence.Configurations.Exams;

public class ExamConfiguration : IEntityTypeConfiguration<Exam>
{
    public void Configure(EntityTypeBuilder<Exam> builder)
    {
        builder.ToTable("exams");
        
        builder.HasKey(x => x.Id);

        builder.Property(x => x.Title)
            .IsRequired()
            .HasMaxLength(200);

        builder.Property(x => x.DepartmentName)
            .IsRequired()
            .HasMaxLength(150);

        builder.Property(x => x.CourseCode)
            .IsRequired()
            .HasMaxLength(20);

        builder.Property(x => x.CourseName)
            .IsRequired()
            .HasMaxLength(150);

        builder.Property(x => x.AcademicYear)
            .IsRequired()
            .HasMaxLength(20);

        builder.Property(x => x.Venue)
            .IsRequired()
            .HasMaxLength(150);

        builder.Property(x => x.TotalMarks)
            .HasPrecision(18, 2);

        builder.Property(x => x.PassingMarks)
            .HasPrecision(18, 2);

        builder.HasIndex(x => x.DepartmentId);
        builder.HasIndex(x => x.CourseId);
        builder.HasIndex(x => x.Status);
        builder.HasIndex(x => x.ExamDate);

        builder.HasQueryFilter(x => !x.IsDeleted);

        builder.HasMany(x => x.Results)
            .WithOne(r => r.Exam)
            .HasForeignKey(r => r.ExamId)
            .OnDelete(DeleteBehavior.Restrict);
    }
}
