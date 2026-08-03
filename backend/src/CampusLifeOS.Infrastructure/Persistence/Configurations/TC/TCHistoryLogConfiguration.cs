using CampusLifeOS.Domain.Entities.TC;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace CampusLifeOS.Infrastructure.Persistence.Configurations.TC;

public class TCHistoryLogConfiguration : IEntityTypeConfiguration<TCHistoryLog>
{
    public void Configure(EntityTypeBuilder<TCHistoryLog> builder)
    {
        builder.ToTable("tc_history_logs");
        builder.HasKey(x => x.Id);
    }
}
