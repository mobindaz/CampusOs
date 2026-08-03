using CampusLifeOS.Domain.Entities.Fees;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace CampusLifeOS.Infrastructure.Persistence.Configurations.Fees;

public class FeeInvoiceConfiguration : IEntityTypeConfiguration<FeeInvoice>
{
    public void Configure(EntityTypeBuilder<FeeInvoice> builder)
    {
        builder.ToTable("fee_invoices");
        builder.HasKey(x => x.Id);
        
        builder.HasIndex(x => x.InvoiceNumber).IsUnique();
        builder.HasIndex(x => x.StudentId);
        builder.HasIndex(x => new { x.StudentId, x.Status, x.DueDate });
        builder.HasIndex(x => x.Status);
        builder.HasIndex(x => x.DueDate);

        builder.HasMany(x => x.Payments)
               .WithOne(x => x.FeeInvoice)
               .HasForeignKey(x => x.FeeInvoiceId)
               .OnDelete(DeleteBehavior.Restrict);

        builder.HasQueryFilter(x => !x.IsDeleted);
    }
}
