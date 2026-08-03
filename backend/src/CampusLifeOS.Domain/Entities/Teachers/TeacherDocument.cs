using System;
using CampusLifeOS.Domain.Common;

namespace CampusLifeOS.Domain.Entities.Teachers;

public class TeacherDocument : BaseEntity
{
    public Guid TeacherId { get; private set; }
    public Teacher Teacher { get; private set; } = null!;
    
    public string DocumentType { get; private set; } = string.Empty;
    public string DocumentName { get; private set; } = string.Empty;
    public string FileUrl { get; private set; } = string.Empty;
    public long FileSize { get; private set; }
    public string MimeType { get; private set; } = string.Empty;
    public DateTime UploadedAt { get; private set; }
    public bool IsVerified { get; private set; }

    private TeacherDocument() { } // EF Core

    public static TeacherDocument Create(Guid teacherId, string documentType, string documentName, string fileUrl, long fileSize, string mimeType)
    {
        return new TeacherDocument
        {
            Id = Guid.NewGuid(),
            TeacherId = teacherId,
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
