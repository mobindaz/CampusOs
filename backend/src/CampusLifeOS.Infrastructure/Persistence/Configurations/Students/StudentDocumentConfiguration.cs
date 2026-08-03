using CampusLifeOS.Domain.Entities.Students;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace CampusLifeOS.Infrastructure.Persistence.Configurations.Students;

public class StudentDocumentConfiguration : IEntityTypeConfiguration<StudentDocument>
{
    public void Configure(EntityTypeBuilder<StudentDocument> builder)
    {
        builder.ToTable("student_documents");
        builder.HasKey(d => d.Id);

        builder.Property(d => d.DocumentType).HasMaxLength(50).IsRequired();
        builder.Property(d => d.DocumentName).HasMaxLength(255).IsRequired();
        builder.Property(d => d.FileUrl).HasMaxLength(1000).IsRequired();
        builder.Property(d => d.MimeType).HasMaxLength(100);
        builder.Property(d => d.Notes).HasMaxLength(500);

        builder.HasIndex(d => d.StudentId);
        
        builder.Ignore(d => d.DomainEvents);
    }
}
