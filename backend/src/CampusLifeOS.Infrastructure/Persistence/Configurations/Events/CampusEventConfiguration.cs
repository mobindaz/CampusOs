using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using CampusLifeOS.Domain.Entities.Events;

namespace CampusLifeOS.Infrastructure.Persistence.Configurations.Events;

public class CampusEventConfiguration : IEntityTypeConfiguration<CampusEvent>
{
    public void Configure(EntityTypeBuilder<CampusEvent> builder)
    {
        builder.ToTable("campus_events");
        builder.HasKey(e => e.Id);
        builder.HasIndex(e => e.EventCode).IsUnique();
        builder.HasIndex(e => e.Status);
        builder.HasIndex(e => e.EventType);
        builder.HasIndex(e => e.StartDateTime);
        builder.HasQueryFilter(e => !e.IsDeleted);

        builder.Property(e => e.EventCode).IsRequired().HasMaxLength(50);
        builder.Property(e => e.Title).IsRequired().HasMaxLength(200);
        builder.Property(e => e.Venue).IsRequired().HasMaxLength(200);
        builder.Property(e => e.OrganizerName).IsRequired().HasMaxLength(100);
        
        builder.HasMany(e => e.Registrations)
               .WithOne(r => r.CampusEvent)
               .HasForeignKey(r => r.EventId)
               .OnDelete(DeleteBehavior.Restrict);
    }
}
