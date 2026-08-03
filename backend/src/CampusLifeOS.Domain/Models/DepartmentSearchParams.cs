using CampusLifeOS.Domain.Enumerations;

namespace CampusLifeOS.Domain.Models;

public record DepartmentSearchParams
{
    public string? SearchTerm { get; init; }
    public DepartmentStatus? Status { get; init; }
    public int PageNumber { get; init; } = 1;
    public int PageSize { get; init; } = 20;
    public string SortBy { get; init; } = "Code";
    public bool SortDescending { get; init; } = false;
}
