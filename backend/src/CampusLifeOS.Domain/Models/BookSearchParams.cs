using CampusLifeOS.Domain.Enumerations;

namespace CampusLifeOS.Domain.Models;

public record BookSearchParams
{
    public string? SearchTerm { get; init; }
    public BookCategory? Category { get; init; }
    public BookStatus? Status { get; init; }
    public bool? IsAvailableOnly { get; init; }
    public int PageNumber { get; init; } = 1;
    public int PageSize { get; init; } = 20;
    public string SortBy { get; init; } = ""Title"";
    public bool SortDescending { get; init; } = false;
}
