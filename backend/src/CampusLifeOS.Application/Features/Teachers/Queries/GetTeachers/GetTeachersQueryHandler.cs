using System.Collections.Generic;
using System.Linq;
using System.Threading;
using System.Threading.Tasks;
using AutoMapper;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Teachers.DTOs;
using CampusLifeOS.Domain.Interfaces;
using CampusLifeOS.Domain.Models;
using MediatR;

namespace CampusLifeOS.Application.Features.Teachers.Queries.GetTeachers;

public class GetTeachersQueryHandler(
    ITeacherRepository teacherRepository,
    IMapper mapper) : IRequestHandler<GetTeachersQuery, Result<PaginatedList<TeacherListItemDto>>>
{
    public async Task<Result<PaginatedList<TeacherListItemDto>>> Handle(GetTeachersQuery request, CancellationToken cancellationToken)
    {
        var searchParams = new TeacherSearchParams
        {
            SearchTerm = request.SearchTerm,
            DepartmentId = request.DepartmentId,
            Status = request.Status,
            Designation = request.Designation,
            Qualification = request.Qualification,
            EmploymentType = request.EmploymentType,
            Gender = request.Gender,
            PageNumber = request.PageNumber,
            PageSize = request.PageSize,
            SortBy = request.SortBy,
            SortDescending = request.SortDescending
        };

        var (items, totalCount) = await teacherRepository.GetAllAsync(searchParams, cancellationToken);
        
        var dtos = mapper.Map<IReadOnlyList<TeacherListItemDto>>(items);
        var paginatedList = new PaginatedList<TeacherListItemDto>(dtos, totalCount, request.PageNumber, request.PageSize);
        
        return Result<PaginatedList<TeacherListItemDto>>.Success(paginatedList);
    }
}
