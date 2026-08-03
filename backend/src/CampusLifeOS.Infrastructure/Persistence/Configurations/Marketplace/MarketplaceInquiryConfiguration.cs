using CampusLifeOS.Domain.Entities.Marketplace;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace CampusLifeOS.Infrastructure.Persistence.Configurations.Marketplace;

public class MarketplaceInquiryConfiguration : IEntityTypeConfiguration<MarketplaceInquiry>
{
    public void Configure(EntityTypeBuilder<MarketplaceInquiry> builder)
    {
        builder.ToTable("marketplace_inquiries");
        builder.HasKey(x => x.Id);
        
        builder.Property(x => x.ItemTitle).IsRequired().HasMaxLength(200);
        builder.Property(x => x.BuyerName).IsRequired().HasMaxLength(200);
        builder.Property(x => x.BuyerEmail).IsRequired().HasMaxLength(200);
        builder.Property(x => x.Message).IsRequired();
        builder.Property(x => x.OfferPrice).HasPrecision(18, 2);
    }
}
