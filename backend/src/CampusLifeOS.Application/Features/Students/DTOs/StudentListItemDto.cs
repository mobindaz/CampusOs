using System;
using CampusLifeOS.Domain.Enumerations;

namespace CampusLifeOS.Application.Features.Students.DTOs;

public record StudentListItemDto
{
    public Guid Id { get; init; }
    public string EnrollmentNumber { get; init; } = string.Empty;
    public string FullName { get; init; } = string.Empty;
    public string Email { get; init; } = string.Empty;
    public string PhoneNumber { get; init; } = string.Empty;
    public string? ProfilePhotoUrl { get; init; }
    public Guid DepartmentId { get; init; }
    public string DepartmentName { get; init; } = string.Empty;
    public string ProgramName { get; init; } = string.Empty;
    public int Semester { get; init; }
    public string AcademicYear { get; init; } = string.Empty;
    public string? Section { get; init; }
    public string? RollNumber { get; init; }
    public StudentStatus Status { get; init; }
    public string StatusLabel { get; init; } = string.Empty;
    public Gender Gender { get; init; }
    public DateOnly AdmissionDate { get; init; }
    public AdmissionType AdmissionType { get; init; }
    public Category Category { get; init; }
    public bool IsHostelResident { get; init; }
    public bool IsTransportUser { get; init; }
    public DateTime CreatedAt { get; init; }
}
