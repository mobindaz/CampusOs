using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using CampusLifeOS.Domain.Entities.Hostel;

namespace CampusLifeOS.Infrastructure.Persistence.Configurations.Hostel;

public class RoomAllocationConfiguration : IEntityTypeConfiguration<RoomAllocation>
{
    public void Configure(EntityTypeBuilder<RoomAllocation> builder)
    {
        builder.ToTable("room_allocations");
        builder.HasKey(x => x.Id);
        builder.HasIndex(x => x.AllocationNumber).IsUnique();
        builder.HasIndex(x => x.StudentId);
        builder.HasQueryFilter(x => !x.IsDeleted);
    }
}
