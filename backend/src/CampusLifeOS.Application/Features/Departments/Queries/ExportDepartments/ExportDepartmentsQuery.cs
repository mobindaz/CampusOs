using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Domain.Models;
using MediatR;

namespace CampusLifeOS.Application.Features.Departments.Queries.ExportDepartments;

public record ExportDepartmentsQuery(string Format, DepartmentSearchParams Parameters) : IRequest<Result<byte[]>>;
