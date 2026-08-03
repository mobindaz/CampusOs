using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using CampusLifeOS.Domain.Entities.Hostel;

namespace CampusLifeOS.Infrastructure.Persistence.Configurations.Hostel;

public class HostelRoomConfiguration : IEntityTypeConfiguration<HostelRoom>
{
    public void Configure(EntityTypeBuilder<HostelRoom> builder)
    {
        builder.ToTable("hostel_rooms");
        builder.HasKey(x => x.Id);
        builder.HasIndex(x => x.RoomNumber);
        builder.HasQueryFilter(x => !x.IsDeleted);
        builder.HasMany(x => x.Allocations).WithOne(x => x.HostelRoom).HasForeignKey(x => x.HostelRoomId);
    }
}
