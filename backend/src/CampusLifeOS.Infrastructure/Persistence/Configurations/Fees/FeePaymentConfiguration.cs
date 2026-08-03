using CampusLifeOS.Domain.Entities.Fees;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace CampusLifeOS.Infrastructure.Persistence.Configurations.Fees;

public class FeePaymentConfiguration : IEntityTypeConfiguration<FeePayment>
{
    public void Configure(EntityTypeBuilder<FeePayment> builder)
    {
        builder.ToTable("fee_payments");
        builder.HasKey(x => x.Id);
        
        builder.HasIndex(x => x.ReceiptNumber).IsUnique();
        builder.HasIndex(x => x.StudentId);
        builder.HasIndex(x => x.PaymentDate);

        builder.HasQueryFilter(x => !x.IsDeleted);
    }
}
