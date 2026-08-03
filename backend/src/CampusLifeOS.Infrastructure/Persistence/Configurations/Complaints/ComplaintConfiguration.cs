using CampusLifeOS.Domain.Entities.Complaints;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace CampusLifeOS.Infrastructure.Persistence.Configurations.Complaints;

public class ComplaintConfiguration : IEntityTypeConfiguration<Complaint>
{
    public void Configure(EntityTypeBuilder<Complaint> builder)
    {
        builder.ToTable("complaints");

        builder.HasKey(x => x.Id);

        builder.HasIndex(x => x.TicketNumber).IsUnique();
        builder.HasIndex(x => x.Category);
        builder.HasIndex(x => x.Priority);
        builder.HasIndex(x => x.Status);
        builder.HasIndex(x => x.ComplainantId);

        builder.Property(x => x.TicketNumber).IsRequired().HasMaxLength(50);
        builder.Property(x => x.Title).IsRequired().HasMaxLength(200);
        builder.Property(x => x.Description).IsRequired();
        builder.Property(x => x.ComplainantName).HasMaxLength(100);
        builder.Property(x => x.ComplainantEmail).HasMaxLength(100);
        builder.Property(x => x.ComplainantRole).HasMaxLength(50);
        builder.Property(x => x.AssignedToName).HasMaxLength(100);

        builder.HasQueryFilter(x => !x.IsDeleted);

        builder.HasMany(x => x.Comments)
            .WithOne(c => c.Complaint)
            .HasForeignKey(c => c.ComplaintId)
            .OnDelete(DeleteBehavior.Cascade);
    }
}
