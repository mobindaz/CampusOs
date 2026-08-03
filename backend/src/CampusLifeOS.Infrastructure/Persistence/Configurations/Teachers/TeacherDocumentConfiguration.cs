using CampusLifeOS.Domain.Entities.Teachers;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace CampusLifeOS.Infrastructure.Persistence.Configurations.Teachers;

public class TeacherDocumentConfiguration : IEntityTypeConfiguration<TeacherDocument>
{
    public void Configure(EntityTypeBuilder<TeacherDocument> builder)
    {
        builder.ToTable("teacher_documents");
        
        builder.HasKey(td => td.Id);
        
        builder.Property(td => td.DocumentType).HasMaxLength(100).IsRequired();
        builder.Property(td => td.DocumentName).HasMaxLength(255).IsRequired();
        builder.Property(td => td.FileUrl).HasMaxLength(1000).IsRequired();
        builder.Property(td => td.MimeType).HasMaxLength(100).IsRequired();
    }
}
