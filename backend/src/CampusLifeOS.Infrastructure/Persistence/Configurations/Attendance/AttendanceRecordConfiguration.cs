using CampusLifeOS.Domain.Entities.Attendance;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace CampusLifeOS.Infrastructure.Persistence.Configurations.Attendance;

public class AttendanceRecordConfiguration : IEntityTypeConfiguration<AttendanceRecord>
{
    public void Configure(EntityTypeBuilder<AttendanceRecord> builder)
    {
        builder.ToTable("attendance_records");

        builder.HasKey(x => x.Id);

        builder.Property(x => x.StudentEnrollmentNumber).HasMaxLength(50).IsRequired();
        builder.Property(x => x.StudentName).HasMaxLength(150).IsRequired();
        builder.Property(x => x.CourseCode).HasMaxLength(20).IsRequired();
        builder.Property(x => x.CourseName).HasMaxLength(150).IsRequired();
        builder.Property(x => x.Section).HasMaxLength(10).IsRequired();
        builder.Property(x => x.AcademicYear).HasMaxLength(15).IsRequired();
        builder.Property(x => x.MarkedByName).HasMaxLength(150).IsRequired();
        builder.Property(x => x.Remarks).HasMaxLength(500);

        builder.HasIndex(x => new { x.StudentId, x.CourseId, x.Date }).IsUnique();
        builder.HasIndex(x => new { x.StudentId, x.Date, x.Status });
        builder.HasIndex(x => new { x.DepartmentId, x.Section, x.Date });
        builder.HasIndex(x => x.Status);
        builder.HasIndex(x => x.Date);

        builder.HasQueryFilter(x => !x.IsDeleted);
    }
}
