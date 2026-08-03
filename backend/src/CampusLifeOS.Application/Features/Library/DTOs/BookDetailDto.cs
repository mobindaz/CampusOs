using System;
using CampusLifeOS.Domain.Enumerations;

namespace CampusLifeOS.Application.Features.Library.DTOs;

public record BookDetailDto
{
    public Guid Id { get; init; }
    public string ISBN { get; init; } = string.Empty;
    public string Title { get; init; } = string.Empty;
    public string Author { get; init; } = string.Empty;
    public string Publisher { get; init; } = string.Empty;
    public string? Edition { get; init; }
    public int PublishYear { get; init; }
    public BookCategory Category { get; init; }
    public string CategoryLabel => Category.ToString();
    public int TotalCopies { get; init; }
    public int AvailableCopies { get; init; }
    public string RackLocation { get; init; } = string.Empty;
    public string? CoverImageUrl { get; init; }
    public decimal Price { get; init; }
    public BookStatus Status { get; init; }
    public string StatusLabel => Status.ToString();
    public bool IsAvailable { get; init; }
    public DateTime CreatedAt { get; init; }
    public DateTime? UpdatedAt { get; init; }
}
