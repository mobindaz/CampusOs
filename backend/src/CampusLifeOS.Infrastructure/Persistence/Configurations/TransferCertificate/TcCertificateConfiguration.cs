using CampusLifeOS.Domain.Entities.TransferCertificate;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace CampusLifeOS.Infrastructure.Persistence.Configurations.TransferCertificate;

/// <summary>
/// EF Core configuration for the TcCertificate entity.
/// </summary>
public class TcCertificateConfiguration : IEntityTypeConfiguration<TcCertificate>
{
    public void Configure(EntityTypeBuilder<TcCertificate> builder)
    {
        builder.ToTable("tc_certificates");

        builder.HasKey(x => x.Id);

        builder.Property(x => x.CertificateNumber)
            .HasMaxLength(30)
            .IsRequired();

        builder.HasIndex(x => x.CertificateNumber)
            .IsUnique();

        builder.Property(x => x.StudentName).HasMaxLength(200);
        builder.Property(x => x.FatherName).HasMaxLength(200);
        builder.Property(x => x.MotherName).HasMaxLength(200);
        builder.Property(x => x.PdfFileUrl).HasMaxLength(500);
        builder.Property(x => x.QrCodeUrl).HasMaxLength(500);

        builder.HasOne(x => x.Application)
            .WithMany()
            .HasForeignKey(x => x.ApplicationId)
            .OnDelete(DeleteBehavior.Restrict);
    }
}
