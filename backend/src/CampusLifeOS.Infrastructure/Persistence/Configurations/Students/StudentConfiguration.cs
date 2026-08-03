using CampusLifeOS.Domain.Entities.Students;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace CampusLifeOS.Infrastructure.Persistence.Configurations.Students;

public class StudentConfiguration : IEntityTypeConfiguration<Student>
{
    public void Configure(EntityTypeBuilder<Student> builder)
    {
        builder.ToTable("students");
        builder.HasKey(s => s.Id);

        builder.Property(s => s.EnrollmentNumber).HasMaxLength(20).IsRequired();
        builder.HasIndex(s => s.EnrollmentNumber).IsUnique();

        builder.Property(s => s.Email).HasMaxLength(256).IsRequired();
        builder.HasIndex(s => s.Email).IsUnique();

        builder.Property(s => s.FirstName).HasMaxLength(100).IsRequired();
        builder.Property(s => s.LastName).HasMaxLength(100).IsRequired();
        builder.Property(s => s.MiddleName).HasMaxLength(100);
        builder.Property(s => s.PhoneNumber).HasMaxLength(15).IsRequired();
        builder.Property(s => s.AlternatePhone).HasMaxLength(15);
        builder.Property(s => s.ProgramName).HasMaxLength(200).IsRequired();
        builder.Property(s => s.AcademicYear).HasMaxLength(10);
        builder.Property(s => s.Section).HasMaxLength(10);
        builder.Property(s => s.RollNumber).HasMaxLength(50);
        
        builder.Property(s => s.Nationality).HasMaxLength(100).HasDefaultValue("Indian");
        builder.Property(s => s.Religion).HasMaxLength(50);
        builder.Property(s => s.MotherTongue).HasMaxLength(100);
        
        builder.Property(s => s.Category).HasConversion<int>();
        builder.Property(s => s.Gender).HasConversion<int>();
        builder.Property(s => s.BloodGroup).HasConversion<int>();
        builder.Property(s => s.Status).HasConversion<int>();
        builder.Property(s => s.AdmissionType).HasConversion<int>();

        builder.Property(s => s.AadhaarNumber).HasMaxLength(12);
        builder.Property(s => s.PanNumber).HasMaxLength(10);

        builder.Property(s => s.CurrentAddressLine1).HasMaxLength(200);
        builder.Property(s => s.CurrentAddressLine2).HasMaxLength(200);
        builder.Property(s => s.CurrentCity).HasMaxLength(100);
        builder.Property(s => s.CurrentState).HasMaxLength(100);
        builder.Property(s => s.CurrentPincode).HasMaxLength(20);
        builder.Property(s => s.CurrentCountry).HasMaxLength(100);

        builder.Property(s => s.PermanentAddressLine1).HasMaxLength(200);
        builder.Property(s => s.PermanentAddressLine2).HasMaxLength(200);
        builder.Property(s => s.PermanentCity).HasMaxLength(100);
        builder.Property(s => s.PermanentState).HasMaxLength(100);
        builder.Property(s => s.PermanentPincode).HasMaxLength(20);
        builder.Property(s => s.PermanentCountry).HasMaxLength(100);

        builder.Property(s => s.FatherName).HasMaxLength(150);
        builder.Property(s => s.MotherName).HasMaxLength(150);
        builder.Property(s => s.LocalGuardianName).HasMaxLength(150);
        builder.Property(s => s.FatherPhone).HasMaxLength(20);
        builder.Property(s => s.MotherPhone).HasMaxLength(20);
        builder.Property(s => s.LocalGuardianPhone).HasMaxLength(20);

        builder.HasMany(s => s.Documents)
               .WithOne(d => d.Student)
               .HasForeignKey(d => d.StudentId)
               .OnDelete(DeleteBehavior.Restrict);

        builder.HasIndex(s => s.DepartmentId);
        builder.HasIndex(s => s.Status);
        builder.HasIndex(s => new { s.Semester, s.AcademicYear });

        builder.HasQueryFilter(s => !s.IsDeleted);
        builder.Ignore(s => s.DomainEvents);
    }
}
