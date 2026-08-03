using System;

namespace CampusLifeOS.Application.Features.Students.DTOs;

public record StudentDocumentDto
{
    public Guid Id { get; init; }
    public Guid StudentId { get; init; }
    public string DocumentType { get; init; } = string.Empty;
    public string DocumentName { get; init; } = string.Empty;
    public string FileUrl { get; init; } = string.Empty;
    public long FileSize { get; init; }
    public string MimeType { get; init; } = string.Empty;
    public DateTime UploadedAt { get; init; }
    public bool IsVerified { get; init; }
    public string? Notes { get; init; }
}
