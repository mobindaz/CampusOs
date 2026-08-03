using System;
using CampusLifeOS.Domain.Common;

namespace CampusLifeOS.Domain.Entities.Students;

public class StudentDocument : BaseEntity
{
    public Guid StudentId { get; private set; }
    public Student Student { get; private set; } = null!;
    public string DocumentType { get; private set; } = string.Empty;
    public string DocumentName { get; private set; } = string.Empty;
    public string FileUrl { get; private set; } = string.Empty;
    public long FileSize { get; private set; }
    public string MimeType { get; private set; } = string.Empty;
    public DateTime UploadedAt { get; private set; }
    public bool IsVerified { get; private set; }
    public Guid? VerifiedBy { get; private set; }
    public DateTime? VerifiedAt { get; private set; }
    public string? Notes { get; private set; }

    private StudentDocument() { } // For EF Core

    public static StudentDocument Create(
        Guid studentId,
        string documentType,
        string documentName,
        string fileUrl,
        long fileSize,
        string mimeType)
    {
        return new StudentDocument
        {
            Id = Guid.NewGuid(),
            StudentId = studentId,
            DocumentType = documentType,
            DocumentName = documentName,
            FileUrl = fileUrl,
            FileSize = fileSize,
            MimeType = mimeType,
            UploadedAt = DateTime.UtcNow,
            IsVerified = false
        };
    }
}
