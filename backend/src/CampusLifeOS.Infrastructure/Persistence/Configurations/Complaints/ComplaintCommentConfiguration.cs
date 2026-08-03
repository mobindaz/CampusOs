using CampusLifeOS.Domain.Entities.Complaints;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace CampusLifeOS.Infrastructure.Persistence.Configurations.Complaints;

public class ComplaintCommentConfiguration : IEntityTypeConfiguration<ComplaintComment>
{
    public void Configure(EntityTypeBuilder<ComplaintComment> builder)
    {
        builder.ToTable("complaint_comments");

        builder.HasKey(x => x.Id);

        builder.Property(x => x.UserName).IsRequired().HasMaxLength(100);
        builder.Property(x => x.UserRole).IsRequired().HasMaxLength(50);
        builder.Property(x => x.CommentText).IsRequired();
    }
}
