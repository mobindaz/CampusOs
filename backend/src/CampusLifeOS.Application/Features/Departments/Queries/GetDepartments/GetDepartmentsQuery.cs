using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Departments.DTOs;
using CampusLifeOS.Domain.Models;
using MediatR;

namespace CampusLifeOS.Application.Features.Departments.Queries.GetDepartments;

public record GetDepartmentsQuery(DepartmentSearchParams Parameters) : IRequest<Result<PaginatedList<DepartmentDto>>>;
