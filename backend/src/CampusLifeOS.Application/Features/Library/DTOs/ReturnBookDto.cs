using System;

namespace CampusLifeOS.Application.Features.Library.DTOs;

public record ReturnBookDto
{
    public Guid BookIssueId { get; init; }
    public DateTime? ReturnDate { get; init; }
    public decimal FinePerDayOverdue { get; init; } = 5.0m;
    public string? Remarks { get; init; }
}
