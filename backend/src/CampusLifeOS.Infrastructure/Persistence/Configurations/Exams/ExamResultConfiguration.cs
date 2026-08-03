using CampusLifeOS.Domain.Entities.Exams;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace CampusLifeOS.Infrastructure.Persistence.Configurations.Exams;

public class ExamResultConfiguration : IEntityTypeConfiguration<ExamResult>
{
    public void Configure(EntityTypeBuilder<ExamResult> builder)
    {
        builder.ToTable("exam_results");
        
        builder.HasKey(x => x.Id);

        builder.Property(x => x.ExamTitle)
            .IsRequired()
            .HasMaxLength(200);

        builder.Property(x => x.StudentEnrollmentNumber)
            .IsRequired()
            .HasMaxLength(50);

        builder.Property(x => x.StudentName)
            .IsRequired()
            .HasMaxLength(150);

        builder.Property(x => x.MarksObtained)
            .HasPrecision(18, 2);

        builder.Property(x => x.MaxMarks)
            .HasPrecision(18, 2);

        builder.Property(x => x.Percentage)
            .HasPrecision(5, 2);

        builder.Property(x => x.Remarks)
            .HasMaxLength(500);

        builder.HasIndex(x => x.StudentId);
        builder.HasIndex(x => x.Grade);
        builder.HasIndex(x => x.IsPassed);

        builder.HasQueryFilter(x => !x.IsDeleted);
    }
}
