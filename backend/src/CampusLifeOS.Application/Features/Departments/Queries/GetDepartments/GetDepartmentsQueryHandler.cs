using System.Collections.Generic;
using System.Threading;
using System.Threading.Tasks;
using AutoMapper;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Departments.DTOs;
using CampusLifeOS.Domain.Interfaces;
using MediatR;

namespace CampusLifeOS.Application.Features.Departments.Queries.GetDepartments;

public class GetDepartmentsQueryHandler(
    IDepartmentRepository departmentRepository,
    IMapper mapper) : IRequestHandler<GetDepartmentsQuery, Result<PaginatedList<DepartmentDto>>>
{
    public async Task<Result<PaginatedList<DepartmentDto>>> Handle(GetDepartmentsQuery request, CancellationToken cancellationToken)
    {
        var (items, totalCount) = await departmentRepository.GetAllAsync(request.Parameters, cancellationToken);
        var dtos = mapper.Map<List<DepartmentDto>>(items);

        var paginatedList = new PaginatedList<DepartmentDto>(dtos, totalCount, request.Parameters.PageNumber, request.Parameters.PageSize);
        return Result<PaginatedList<DepartmentDto>>.Success(paginatedList);
    }
}
