using CampusLifeOS.Domain.Entities.Notifications;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace CampusLifeOS.Infrastructure.Persistence.Configurations.Notifications;

public class NotificationConfiguration : IEntityTypeConfiguration<Notification>
{
    public void Configure(EntityTypeBuilder<Notification> builder)
    {
        builder.ToTable("notifications");
        builder.HasKey(x => x.Id);

        builder.Property(x => x.Title).HasMaxLength(200).IsRequired();
        builder.Property(x => x.Message).IsRequired();

        builder.HasIndex(x => x.NotificationType);
        builder.HasIndex(x => x.Priority);
        builder.HasIndex(x => x.Channel);
        builder.HasIndex(x => x.TargetType);
        builder.HasIndex(x => x.SenderUserId);
        builder.HasIndex(x => x.CreatedAt);

        builder.HasQueryFilter(x => !x.IsDeleted);

        builder.HasMany(x => x.Recipients)
               .WithOne(x => x.Notification)
               .HasForeignKey(x => x.NotificationId)
               .OnDelete(DeleteBehavior.Cascade);
    }
}
