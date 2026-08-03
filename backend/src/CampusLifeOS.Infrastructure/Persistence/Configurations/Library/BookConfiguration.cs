using CampusLifeOS.Domain.Entities.Library;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace CampusLifeOS.Infrastructure.Persistence.Configurations.Library;

public class BookConfiguration : IEntityTypeConfiguration<Book>
{
    public void Configure(EntityTypeBuilder<Book> builder)
    {
        builder.ToTable(""books"");
        builder.HasKey(x => x.Id);
        
        builder.HasIndex(x => x.ISBN).IsUnique();
        builder.HasIndex(x => x.Category);
        builder.HasIndex(x => x.Status);
        builder.HasIndex(x => x.Title);

        builder.HasQueryFilter(x => !x.IsDeleted);
    }
}
