using CampusLifeOS.Domain.Entities.TransferCertificate;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace CampusLifeOS.Infrastructure.Persistence.Configurations.TransferCertificate;

/// <summary>
/// EF Core configuration for the TcApplication entity.
/// </summary>
public class TcApplicationConfiguration : IEntityTypeConfiguration<TcApplication>
{
    public void Configure(EntityTypeBuilder<TcApplication> builder)
    {
        builder.ToTable("tc_applications");

        builder.HasKey(x => x.Id);

        builder.Property(x => x.ApplicationNumber)
            .HasMaxLength(30)
            .IsRequired();
            
        builder.HasIndex(x => x.ApplicationNumber)
            .IsUnique();

        builder.Property(x => x.StudentName).HasMaxLength(200);
        builder.Property(x => x.EnrollmentNumber).HasMaxLength(200);
        builder.Property(x => x.Email).HasMaxLength(200);
        builder.Property(x => x.Department).HasMaxLength(200);
        builder.Property(x => x.Program).HasMaxLength(200);
        builder.Property(x => x.ReasonForLeaving).HasMaxLength(2000);

        builder.HasIndex(x => x.Status);
        builder.HasIndex(x => x.StudentId);
        builder.HasIndex(x => x.CurrentStepOrder);

        builder.HasMany(x => x.Steps)
            .WithOne(x => x.TcApplication)
            .HasForeignKey(x => x.ApplicationId)
            .OnDelete(DeleteBehavior.Cascade);

        builder.HasMany(x => x.ApprovalHistory)
            .WithOne(x => x.TcApplication)
            .HasForeignKey(x => x.ApplicationId)
            .OnDelete(DeleteBehavior.Cascade);

        builder.HasQueryFilter(x => !x.IsDeleted);
    }
}
