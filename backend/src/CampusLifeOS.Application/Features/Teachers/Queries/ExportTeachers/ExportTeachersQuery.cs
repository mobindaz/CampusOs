using System;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Domain.Enumerations;
using MediatR;

namespace CampusLifeOS.Application.Features.Teachers.Queries.ExportTeachers;

public record ExportTeachersQuery : IRequest<Result<byte[]>>
{
    public string Format { get; init; } = "excel"; // "excel", "pdf", "pdf-profile"
    public Guid? TeacherId { get; init; }
    public string? SearchTerm { get; init; }
    public Guid? DepartmentId { get; init; }
    public TeacherStatus? Status { get; init; }
}
