using CampusLifeOS.Domain.Entities.Transport;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace CampusLifeOS.Infrastructure.Persistence.Configurations.Transport;

public class BusRouteConfiguration : IEntityTypeConfiguration<BusRoute>
{
    public void Configure(EntityTypeBuilder<BusRoute> builder)
    {
        builder.ToTable("bus_routes");

        builder.HasKey(x => x.Id);
        
        builder.HasQueryFilter(x => !x.IsDeleted);

        builder.HasIndex(x => x.RouteNumber).IsUnique();
        builder.HasIndex(x => x.Status);
        builder.HasIndex(x => x.MonthlyFee);

        builder.Property(x => x.RouteName).IsRequired().HasMaxLength(200);
        builder.Property(x => x.RouteNumber).IsRequired().HasMaxLength(50);
        builder.Property(x => x.StartPoint).IsRequired().HasMaxLength(200);
        builder.Property(x => x.EndPoint).IsRequired().HasMaxLength(200);
        builder.Property(x => x.MonthlyFee).HasColumnType("decimal(18,2)");
        builder.Property(x => x.DistanceKm).HasColumnType("decimal(18,2)");
        
        builder.HasMany(x => x.Passes)
            .WithOne(x => x.BusRoute)
            .HasForeignKey(x => x.BusRouteId)
            .OnDelete(DeleteBehavior.Restrict);
    }
}
