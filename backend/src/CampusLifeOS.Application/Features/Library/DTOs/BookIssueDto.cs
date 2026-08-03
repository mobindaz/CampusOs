using System;
using CampusLifeOS.Domain.Enumerations;

namespace CampusLifeOS.Application.Features.Library.DTOs;

public record BookIssueDto
{
    public Guid Id { get; init; }
    public Guid BookId { get; init; }
    public string BookTitle { get; init; } = string.Empty;
    public string ISBN { get; init; } = string.Empty;
    public Guid BorrowerId { get; init; }
    public string BorrowerName { get; init; } = string.Empty;
    public string BorrowerEmail { get; init; } = string.Empty;
    public string BorrowerType { get; init; } = string.Empty;
    public DateTime IssueDate { get; init; }
    public DateTime DueDate { get; init; }
    public DateTime? ReturnDate { get; init; }
    public BorrowStatus Status { get; init; }
    public string StatusLabel => Status.ToString();
    public decimal FineAmount { get; init; }
    public bool IsFinePaid { get; init; }
    public bool IsOverdue { get; init; }
    public string? Remarks { get; init; }
}
