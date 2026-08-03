using CampusLifeOS.Domain.Entities.TransferCertificate;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace CampusLifeOS.Infrastructure.Persistence.Configurations.TransferCertificate;

/// <summary>
/// EF Core configuration for the TcApplicationStep entity.
/// </summary>
public class TcApplicationStepConfiguration : IEntityTypeConfiguration<TcApplicationStep>
{
    public void Configure(EntityTypeBuilder<TcApplicationStep> builder)
    {
        builder.ToTable("tc_application_steps");

        builder.HasKey(x => x.Id);

        builder.Property(x => x.StepName)
            .HasMaxLength(200);

        builder.HasIndex(x => new { x.ApplicationId, x.StepOrder });
    }
}
