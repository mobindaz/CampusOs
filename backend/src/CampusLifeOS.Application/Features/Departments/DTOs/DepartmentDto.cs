using System;
using CampusLifeOS.Domain.Enumerations;

namespace CampusLifeOS.Application.Features.Departments.DTOs;

public record DepartmentDto
{
    public Guid Id { get; init; }
    public string Code { get; init; } = string.Empty;
    public string Name { get; init; } = string.Empty;
    public string Description { get; init; } = string.Empty;
    public Guid? HeadOfDepartmentId { get; init; }
    public string? HeadOfDepartmentName { get; init; }
    public string ContactEmail { get; init; } = string.Empty;
    public string ContactPhone { get; init; } = string.Empty;
    public string BuildingName { get; init; } = string.Empty;
    public string RoomNumber { get; init; } = string.Empty;
    public int TotalFaculty { get; init; }
    public int TotalStudents { get; init; }
    public DepartmentStatus Status { get; init; }
    public string StatusLabel => Status.ToString();
    public int ProgramCount { get; init; }
    public DateTimeOffset CreatedAt { get; init; }
}
