using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading;
using System.Threading.Tasks;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Students.DTOs;
using CampusLifeOS.Domain.Enumerations;
using CampusLifeOS.Domain.Interfaces;
using CampusLifeOS.Domain.Models;
using MediatR;

namespace CampusLifeOS.Application.Features.Students.Queries.GetStudentStats;

public class GetStudentStatsQueryHandler : IRequestHandler<GetStudentStatsQuery, Result<StudentStatsDto>>
{
    private readonly IStudentRepository _studentRepository;

    public GetStudentStatsQueryHandler(IStudentRepository studentRepository)
    {
        _studentRepository = studentRepository;
    }

    public async Task<Result<StudentStatsDto>> Handle(GetStudentStatsQuery request, CancellationToken cancellationToken)
    {
        var activeCountTask = _studentRepository.GetCountByStatusAsync(StudentStatus.Active, cancellationToken);
        var inactiveCountTask = _studentRepository.GetCountByStatusAsync(StudentStatus.Inactive, cancellationToken);
        var graduatedCountTask = _studentRepository.GetCountByStatusAsync(StudentStatus.Graduated, cancellationToken);
        
        await Task.WhenAll(activeCountTask, inactiveCountTask, graduatedCountTask);

        var searchParams = new StudentSearchParams { PageSize = 1 };
        var (_, totalCount) = await _studentRepository.GetAllAsync(searchParams, cancellationToken);

        var dto = new StudentStatsDto
        {
            TotalStudents = totalCount,
            ActiveStudents = activeCountTask.Result,
            InactiveStudents = inactiveCountTask.Result,
            GraduatedStudents = graduatedCountTask.Result,
            // Assuming simplified values for now; real implementation might query group by
            HostelResidents = 0,
            TransportUsers = 0,
            ScholarshipHolders = 0,
            NewAdmissionsThisMonth = 0,
            GenderBreakdown = new Dictionary<string, int>(),
            StatusBreakdown = new Dictionary<string, int>
            {
                { "Active", activeCountTask.Result },
                { "Inactive", inactiveCountTask.Result },
                { "Graduated", graduatedCountTask.Result }
            },
            SemesterBreakdown = new Dictionary<string, int>()
        };

        return Result<StudentStatsDto>.Success(dto);
    }
}
