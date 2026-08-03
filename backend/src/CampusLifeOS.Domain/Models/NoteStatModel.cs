namespace CampusLifeOS.Domain.Models;

using System;

public record NoteStatModel(
    Guid DocumentId,
    string DocumentName,
    string Category,
    int DownloadCount
);
