using System.Threading;
using System.Threading.Tasks;
using AutoMapper;
using CampusLifeOS.Application.Common.Interfaces;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Attendance.DTOs;
using CampusLifeOS.Domain.Entities.Attendance;
using CampusLifeOS.Domain.Interfaces;
using MediatR;

namespace CampusLifeOS.Application.Features.Attendance.Commands.MarkAttendance;

public class MarkAttendanceCommandHandler(
    IAttendanceRepository attendanceRepository,
    IUnitOfWork unitOfWork,
    ICurrentUserService currentUserService,
    IMapper mapper) : IRequestHandler<MarkAttendanceCommand, Result<AttendanceRecordDto>>
{
    public async Task<Result<AttendanceRecordDto>> Handle(MarkAttendanceCommand request, CancellationToken cancellationToken)
    {
        var existingRecord = await attendanceRepository.GetByStudentAndCourseAsync(
            request.Data.StudentId, 
            request.Data.CourseId, 
            request.Data.Date, 
            cancellationToken);

        AttendanceRecord record;

        if (existingRecord != null && existingRecord.Type == request.Data.Type)
        {
            existingRecord.UpdateStatus(request.Data.Status, request.Data.Remarks);
            await attendanceRepository.UpdateAsync(existingRecord, cancellationToken);
            record = existingRecord;
        }
        else
        {
            record = AttendanceRecord.Create(
                request.Data.StudentId,
                request.Data.StudentEnrollmentNumber,
                request.Data.StudentName,
                request.Data.DepartmentId,
                request.Data.CourseId,
                request.Data.CourseCode,
                request.Data.CourseName,
                request.Data.Section,
                request.Data.AcademicYear,
                request.Data.Date,
                request.Data.Status,
                request.Data.Type,
                currentUserService.UserId ?? System.Guid.Empty,
                currentUserService.UserName ?? "System",
                request.Data.Remarks,
                request.Data.TimeIn,
                request.Data.TimeOut);

            await attendanceRepository.AddAsync(record, cancellationToken);
        }

        await unitOfWork.SaveChangesAsync(cancellationToken);

        var dto = mapper.Map<AttendanceRecordDto>(record);
        return Result<AttendanceRecordDto>.Success(dto);
    }
}
