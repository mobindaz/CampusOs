using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Departments.DTOs;
using MediatR;

namespace CampusLifeOS.Application.Features.Departments.Commands.CreateDepartment;

public record CreateDepartmentCommand(CreateDepartmentDto Data) : IRequest<Result<DepartmentDto>>;
