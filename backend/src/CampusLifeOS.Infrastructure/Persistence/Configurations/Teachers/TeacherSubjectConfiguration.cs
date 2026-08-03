using CampusLifeOS.Domain.Entities.Teachers;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace CampusLifeOS.Infrastructure.Persistence.Configurations.Teachers;

public class TeacherSubjectConfiguration : IEntityTypeConfiguration<TeacherSubject>
{
    public void Configure(EntityTypeBuilder<TeacherSubject> builder)
    {
        builder.ToTable("teacher_subjects");
        
        builder.HasKey(ts => ts.Id);
        
        builder.Property(ts => ts.SubjectCode).HasMaxLength(50).IsRequired();
        builder.Property(ts => ts.SubjectName).HasMaxLength(200).IsRequired();
        builder.Property(ts => ts.AcademicYear).HasMaxLength(20).IsRequired();
    }
}
