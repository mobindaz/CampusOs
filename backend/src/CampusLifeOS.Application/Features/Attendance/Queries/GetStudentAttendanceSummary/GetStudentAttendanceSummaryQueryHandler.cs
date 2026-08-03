using System.Threading;
using System.Threading.Tasks;
using AutoMapper;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Attendance.DTOs;
using CampusLifeOS.Domain.Interfaces;
using MediatR;

namespace CampusLifeOS.Application.Features.Attendance.Queries.GetStudentAttendanceSummary;

public class GetStudentAttendanceSummaryQueryHandler(
    IAttendanceRepository attendanceRepository,
    IMapper mapper) : IRequestHandler<GetStudentAttendanceSummaryQuery, Result<AttendanceSummaryDto>>
{
    public async Task<Result<AttendanceSummaryDto>> Handle(GetStudentAttendanceSummaryQuery request, CancellationToken cancellationToken)
    {
        var summary = await attendanceRepository.GetStudentAttendanceSummaryAsync(request.StudentId, request.CourseId, cancellationToken);
        
        var dto = mapper.Map<AttendanceSummaryDto>(summary);
        
        // Logic for shortage (e.g. less than 75%)
        if (dto != null)
        {
            dto = dto with { IsShortage = dto.AttendancePercentage < 75.0 };
            return Result<AttendanceSummaryDto>.Success(dto);
        }

        return Result<AttendanceSummaryDto>.Failure("Could not calculate summary.");
    }
}
