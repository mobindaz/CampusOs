using System.Collections.Generic;
using System.Threading;
using System.Threading.Tasks;
using AutoMapper;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Attendance.DTOs;
using CampusLifeOS.Domain.Interfaces;
using MediatR;

namespace CampusLifeOS.Application.Features.Attendance.Queries.GetAttendanceShortageList;

public class GetAttendanceShortageListQueryHandler(
    IAttendanceRepository attendanceRepository,
    IMapper mapper) : IRequestHandler<GetAttendanceShortageListQuery, Result<IReadOnlyList<AttendanceShortageDto>>>
{
    public async Task<Result<IReadOnlyList<AttendanceShortageDto>>> Handle(GetAttendanceShortageListQuery request, CancellationToken cancellationToken)
    {
        var shortageList = await attendanceRepository.GetShortageListAsync(
            request.DepartmentId, 
            request.Section, 
            request.ThresholdPercentage, 
            cancellationToken);

        var dtos = mapper.Map<IReadOnlyList<AttendanceShortageDto>>(shortageList);
        return Result<IReadOnlyList<AttendanceShortageDto>>.Success(dtos);
    }
}
