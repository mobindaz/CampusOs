using System;
using CampusLifeOS.Domain.Enumerations;

namespace CampusLifeOS.Domain.Models;

public record ProgramSearchParams
{
    public string? SearchTerm { get; init; }
    public Guid? DepartmentId { get; init; }
    public DegreeLevel? DegreeLevel { get; init; }
    public DepartmentStatus? Status { get; init; }
    public int PageNumber { get; init; } = 1;
    public int PageSize { get; init; } = 20;
    public string SortBy { get; init; } = "ProgramCode";
    public bool SortDescending { get; init; } = false;
}
