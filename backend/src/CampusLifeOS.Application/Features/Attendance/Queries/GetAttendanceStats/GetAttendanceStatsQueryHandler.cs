using System.Threading;
using System.Threading.Tasks;
using AutoMapper;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Attendance.DTOs;
using CampusLifeOS.Domain.Interfaces;
using MediatR;

namespace CampusLifeOS.Application.Features.Attendance.Queries.GetAttendanceStats;

public class GetAttendanceStatsQueryHandler(
    IAttendanceRepository attendanceRepository,
    IMapper mapper) : IRequestHandler<GetAttendanceStatsQuery, Result<AttendanceStatsDto>>
{
    public async Task<Result<AttendanceStatsDto>> Handle(GetAttendanceStatsQuery request, CancellationToken cancellationToken)
    {
        var stats = await attendanceRepository.GetStatsAsync(request.Date, request.DepartmentId, cancellationToken);
        var dto = mapper.Map<AttendanceStatsDto>(stats);
        return Result<AttendanceStatsDto>.Success(dto);
    }
}
