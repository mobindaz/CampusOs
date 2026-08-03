using System.Collections.Generic;
using System.Linq;
using System.Threading;
using System.Threading.Tasks;
using AutoMapper;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Students.DTOs;
using CampusLifeOS.Domain.Interfaces;
using CampusLifeOS.Domain.Models;
using MediatR;

namespace CampusLifeOS.Application.Features.Students.Queries.GetStudents;

public class GetStudentsQueryHandler : IRequestHandler<GetStudentsQuery, Result<PaginatedList<StudentListItemDto>>>
{
    private readonly IStudentRepository _studentRepository;
    private readonly IMapper _mapper;

    public GetStudentsQueryHandler(IStudentRepository studentRepository, IMapper mapper)
    {
        _studentRepository = studentRepository;
        _mapper = mapper;
    }

    public async Task<Result<PaginatedList<StudentListItemDto>>> Handle(GetStudentsQuery request, CancellationToken cancellationToken)
    {
        var searchParams = new StudentSearchParams
        {
            SearchTerm = request.SearchTerm,
            DepartmentId = request.DepartmentId,
            Status = request.Status,
            Gender = request.Gender,
            Semester = request.Semester,
            AcademicYear = request.AcademicYear,
            AdmissionType = request.AdmissionType,
            Category = request.Category,
            IsHostelResident = request.IsHostelResident,
            IsTransportUser = request.IsTransportUser,
            PageNumber = request.PageNumber,
            PageSize = request.PageSize,
            SortBy = request.SortBy,
            SortDescending = request.SortDescending
        };

        var (items, totalCount) = await _studentRepository.GetAllAsync(searchParams, cancellationToken);

        var dtoList = _mapper.Map<List<StudentListItemDto>>(items);
        var paginatedList = PaginatedList<StudentListItemDto>.Create(dtoList, totalCount, request.PageNumber, request.PageSize);

        return Result<PaginatedList<StudentListItemDto>>.Success(paginatedList);
    }
}
