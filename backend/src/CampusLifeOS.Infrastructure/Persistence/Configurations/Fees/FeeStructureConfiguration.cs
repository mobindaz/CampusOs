using CampusLifeOS.Domain.Entities.Fees;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace CampusLifeOS.Infrastructure.Persistence.Configurations.Fees;

public class FeeStructureConfiguration : IEntityTypeConfiguration<FeeStructure>
{
    public void Configure(EntityTypeBuilder<FeeStructure> builder)
    {
        builder.ToTable("fee_structures");
        builder.HasKey(x => x.Id);
        
        builder.HasIndex(x => x.DepartmentId);
        builder.HasIndex(x => x.AcademicYear);
        builder.HasIndex(x => x.FeeType);

        builder.HasQueryFilter(x => !x.IsDeleted);
    }
}
