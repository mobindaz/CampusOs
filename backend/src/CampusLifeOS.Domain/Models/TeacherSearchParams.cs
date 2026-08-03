using System;
using CampusLifeOS.Domain.Enumerations;

namespace CampusLifeOS.Domain.Models;

public record TeacherSearchParams
{
    public string? SearchTerm { get; init; }
    public Guid? DepartmentId { get; init; }
    public TeacherStatus? Status { get; init; }
    public Designation? Designation { get; init; }
    public Qualification? Qualification { get; init; }
    public EmploymentType? EmploymentType { get; init; }
    public Gender? Gender { get; init; }
    public int PageNumber { get; init; } = 1;
    public int PageSize { get; init; } = 20;
    public string SortBy { get; init; } = "EmployeeCode";
    public bool SortDescending { get; init; } = false;
}
