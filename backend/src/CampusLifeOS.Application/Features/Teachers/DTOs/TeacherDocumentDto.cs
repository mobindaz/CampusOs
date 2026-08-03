using System;

namespace CampusLifeOS.Application.Features.Teachers.DTOs;

public record TeacherDocumentDto(
    Guid Id,
    Guid TeacherId,
    string DocumentType,
    string DocumentName,
    string FileUrl,
    long FileSize,
    string MimeType,
    DateTime UploadedAt,
    bool IsVerified
);
