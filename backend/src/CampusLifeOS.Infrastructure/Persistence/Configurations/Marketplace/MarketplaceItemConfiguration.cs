using CampusLifeOS.Domain.Entities.Marketplace;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace CampusLifeOS.Infrastructure.Persistence.Configurations.Marketplace;

public class MarketplaceItemConfiguration : IEntityTypeConfiguration<MarketplaceItem>
{
    public void Configure(EntityTypeBuilder<MarketplaceItem> builder)
    {
        builder.ToTable("marketplace_items");
        builder.HasKey(x => x.Id);

        builder.Property(x => x.Title).IsRequired().HasMaxLength(200);
        builder.Property(x => x.Description).IsRequired();
        builder.Property(x => x.Price).HasPrecision(18, 2);
        builder.Property(x => x.Location).IsRequired().HasMaxLength(500);

        builder.HasIndex(x => x.Category);
        builder.HasIndex(x => x.Condition);
        builder.HasIndex(x => x.Status);
        builder.HasIndex(x => x.Price);
        builder.HasIndex(x => x.SellerId);

        builder.HasQueryFilter(x => !x.IsDeleted);

        builder.HasMany(x => x.Inquiries)
               .WithOne(x => x.MarketplaceItem)
               .HasForeignKey(x => x.MarketplaceItemId)
               .OnDelete(DeleteBehavior.Cascade);
    }
}
