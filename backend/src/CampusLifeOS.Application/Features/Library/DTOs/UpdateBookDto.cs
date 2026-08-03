using CampusLifeOS.Domain.Enumerations;

namespace CampusLifeOS.Application.Features.Library.DTOs;

public record UpdateBookDto
{
    public string ISBN { get; init; } = string.Empty;
    public string Title { get; init; } = string.Empty;
    public string Author { get; init; } = string.Empty;
    public string Publisher { get; init; } = string.Empty;
    public string? Edition { get; init; }
    public int PublishYear { get; init; }
    public BookCategory Category { get; init; }
    public int TotalCopies { get; init; }
    public string RackLocation { get; init; } = string.Empty;
    public decimal Price { get; init; }
    public string? CoverImageUrl { get; init; }
    public BookStatus Status { get; init; }
}
