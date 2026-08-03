using System;
using CampusLifeOS.Domain.Enumerations;

namespace CampusLifeOS.Domain.Models;

public record BookIssueSearchParams
{
    public string? SearchTerm { get; init; }
    public Guid? BorrowerId { get; init; }
    public Guid? BookId { get; init; }
    public BorrowStatus? Status { get; init; }
    public bool? IsOverdueOnly { get; init; }
    public int PageNumber { get; init; } = 1;
    public int PageSize { get; init; } = 20;
    public string SortBy { get; init; } = ""IssueDate"";
    public bool SortDescending { get; init; } = true;
}
