using CampusLifeOS.Domain.Entities.Identity;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace CampusLifeOS.Infrastructure.Persistence.Configurations.Identity
{
    public class RefreshTokenConfiguration : IEntityTypeConfiguration<RefreshToken>
    {
        public void Configure(EntityTypeBuilder<RefreshToken> builder)
        {
            builder.ToTable("refresh_tokens");

            builder.HasKey(t => t.Id);

            builder.Property(t => t.Token).IsRequired().HasMaxLength(512);
            builder.HasIndex(t => t.Token).IsUnique();

            builder.HasOne(t => t.User)
                .WithMany(u => u.RefreshTokens)
                .HasForeignKey(t => t.UserId)
                .OnDelete(DeleteBehavior.Cascade);

            builder.Property(t => t.CreatedByIp).HasMaxLength(256);
            builder.Property(t => t.RevokedByIp).HasMaxLength(256);
            builder.Property(t => t.UserAgent).HasMaxLength(256);
            builder.Property(t => t.ReplacedByToken).HasMaxLength(512);

            builder.Ignore(t => t.DomainEvents);
        }
    }
}
