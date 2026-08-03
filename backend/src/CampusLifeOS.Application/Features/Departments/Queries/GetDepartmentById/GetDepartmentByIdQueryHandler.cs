using System.Threading;
using System.Threading.Tasks;
using AutoMapper;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Departments.DTOs;
using CampusLifeOS.Domain.Interfaces;
using MediatR;

namespace CampusLifeOS.Application.Features.Departments.Queries.GetDepartmentById;

public class GetDepartmentByIdQueryHandler(
    IDepartmentRepository departmentRepository,
    IMapper mapper) : IRequestHandler<GetDepartmentByIdQuery, Result<DepartmentDto>>
{
    public async Task<Result<DepartmentDto>> Handle(GetDepartmentByIdQuery request, CancellationToken cancellationToken)
    {
        var department = await departmentRepository.GetByIdAsync(request.Id, cancellationToken, includePrograms: true);
        if (department == null)
        {
            return Result<DepartmentDto>.Failure("Department not found.");
        }

        var dto = mapper.Map<DepartmentDto>(department);
        return Result<DepartmentDto>.Success(dto);
    }
}
