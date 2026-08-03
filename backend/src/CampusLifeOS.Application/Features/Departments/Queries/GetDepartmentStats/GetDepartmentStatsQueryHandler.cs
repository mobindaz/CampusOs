using System.Threading;
using System.Threading.Tasks;
using AutoMapper;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Departments.DTOs;
using CampusLifeOS.Domain.Interfaces;
using MediatR;

namespace CampusLifeOS.Application.Features.Departments.Queries.GetDepartmentStats;

public class GetDepartmentStatsQueryHandler(
    IDepartmentRepository departmentRepository,
    IMapper mapper) : IRequestHandler<GetDepartmentStatsQuery, Result<DepartmentStatsDto>>
{
    public async Task<Result<DepartmentStatsDto>> Handle(GetDepartmentStatsQuery request, CancellationToken cancellationToken)
    {
        var stats = await departmentRepository.GetStatsAsync(cancellationToken);
        var dto = mapper.Map<DepartmentStatsDto>(stats);
        return Result<DepartmentStatsDto>.Success(dto);
    }
}
