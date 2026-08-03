using System;

namespace CampusLifeOS.Application.Features.Library.DTOs;

public record IssueBookDto
{
    public Guid BookId { get; init; }
    public Guid BorrowerId { get; init; }
    public string BorrowerName { get; init; } = string.Empty;
    public string BorrowerEmail { get; init; } = string.Empty;
    public string BorrowerType { get; init; } = string.Empty;
    public int DueDays { get; init; } = 14;
    public string? Remarks { get; init; }
}
