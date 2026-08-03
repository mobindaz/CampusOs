using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using CampusLifeOS.Domain.Entities.Events;

namespace CampusLifeOS.Infrastructure.Persistence.Configurations.Events;

public class EventRegistrationConfiguration : IEntityTypeConfiguration<EventRegistration>
{
    public void Configure(EntityTypeBuilder<EventRegistration> builder)
    {
        builder.ToTable("event_registrations");
        builder.HasKey(e => e.Id);
        builder.HasIndex(e => new { e.EventId, e.StudentId }).IsUnique();

        builder.Property(e => e.StudentName).IsRequired().HasMaxLength(100);
        builder.Property(e => e.StudentEmail).IsRequired().HasMaxLength(100);
        builder.Property(e => e.StudentEnrollmentNumber).IsRequired().HasMaxLength(50);
    }
}
