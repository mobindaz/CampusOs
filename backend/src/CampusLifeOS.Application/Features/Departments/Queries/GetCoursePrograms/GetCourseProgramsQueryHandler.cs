using System.Collections.Generic;
using System.Threading;
using System.Threading.Tasks;
using AutoMapper;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Departments.DTOs;
using CampusLifeOS.Domain.Interfaces;
using MediatR;

namespace CampusLifeOS.Application.Features.Departments.Queries.GetCoursePrograms;

public class GetCourseProgramsQueryHandler(
    ICourseProgramRepository programRepository,
    IMapper mapper) : IRequestHandler<GetCourseProgramsQuery, Result<PaginatedList<CourseProgramDto>>>
{
    public async Task<Result<PaginatedList<CourseProgramDto>>> Handle(GetCourseProgramsQuery request, CancellationToken cancellationToken)
    {
        var (items, totalCount) = await programRepository.GetAllAsync(request.Parameters, cancellationToken);
        var dtos = mapper.Map<List<CourseProgramDto>>(items);

        var paginatedList = new PaginatedList<CourseProgramDto>(dtos, totalCount, request.Parameters.PageNumber, request.Parameters.PageSize);
        return Result<PaginatedList<CourseProgramDto>>.Success(paginatedList);
    }
}
