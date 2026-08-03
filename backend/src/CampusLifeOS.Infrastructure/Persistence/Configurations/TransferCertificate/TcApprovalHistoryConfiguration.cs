using CampusLifeOS.Domain.Entities.TransferCertificate;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace CampusLifeOS.Infrastructure.Persistence.Configurations.TransferCertificate;

/// <summary>
/// EF Core configuration for the TcApprovalHistory entity.
/// </summary>
public class TcApprovalHistoryConfiguration : IEntityTypeConfiguration<TcApprovalHistory>
{
    public void Configure(EntityTypeBuilder<TcApprovalHistory> builder)
    {
        builder.ToTable("tc_approval_history");

        builder.HasKey(x => x.Id);

        builder.Property(x => x.ActionByName)
            .HasMaxLength(150);

        builder.Property(x => x.Remarks)
            .HasMaxLength(2000);

        builder.Property(x => x.IpAddress)
            .HasMaxLength(50);

        builder.HasIndex(x => new { x.ApplicationId, x.ActionAt });
    }
}
