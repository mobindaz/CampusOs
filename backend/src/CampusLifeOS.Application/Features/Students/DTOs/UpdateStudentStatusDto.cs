using CampusLifeOS.Domain.Enumerations;

namespace CampusLifeOS.Application.Features.Students.DTOs;

public record UpdateStudentStatusDto
{
    public StudentStatus Status { get; init; }
}
