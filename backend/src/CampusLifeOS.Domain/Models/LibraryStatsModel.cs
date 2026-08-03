using System.Collections.Generic;

namespace CampusLifeOS.Domain.Models;

public record LibraryStatsModel
{
    public int TotalBooks { get; init; }
    public int TotalCopies { get; init; }
    public int AvailableCopies { get; init; }
    public int TotalIssued { get; init; }
    public int TotalOverdue { get; init; }
    public decimal TotalFineCollected { get; init; }
    public Dictionary<string, int> CategoryBreakdown { get; init; } = new();
}
