using CampusLifeOS.Domain.Enumerations;

namespace CampusLifeOS.Application.Features.Departments.DTOs;

public record DepartmentExportDto
{
    public string Code { get; init; } = string.Empty;
    public string Name { get; init; } = string.Empty;
    public string? HeadOfDepartmentName { get; init; }
    public string ContactEmail { get; init; } = string.Empty;
    public string ContactPhone { get; init; } = string.Empty;
    public string BuildingName { get; init; } = string.Empty;
    public int TotalFaculty { get; init; }
    public int TotalStudents { get; init; }
    public DepartmentStatus Status { get; init; }
}
