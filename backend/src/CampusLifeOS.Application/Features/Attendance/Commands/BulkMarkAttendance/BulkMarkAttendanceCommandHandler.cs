using System.Collections.Generic;
using System.Threading;
using System.Threading.Tasks;
using CampusLifeOS.Application.Common.Interfaces;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Domain.Entities.Attendance;
using CampusLifeOS.Domain.Interfaces;
using MediatR;

namespace CampusLifeOS.Application.Features.Attendance.Commands.BulkMarkAttendance;

public class BulkMarkAttendanceCommandHandler(
    IAttendanceRepository attendanceRepository,
    IUnitOfWork unitOfWork,
    ICurrentUserService currentUserService) : IRequestHandler<BulkMarkAttendanceCommand, Result<int>>
{
    public async Task<Result<int>> Handle(BulkMarkAttendanceCommand request, CancellationToken cancellationToken)
    {
        var recordsToAdd = new List<AttendanceRecord>();
        int processedCount = 0;

        foreach (var student in request.Data.Students)
        {
            var existingRecord = await attendanceRepository.GetByStudentAndCourseAsync(
                student.StudentId, 
                request.Data.CourseId, 
                request.Data.Date, 
                cancellationToken);

            if (existingRecord != null && existingRecord.Type == request.Data.Type)
            {
                existingRecord.UpdateStatus(student.Status, student.Remarks);
                await attendanceRepository.UpdateAsync(existingRecord, cancellationToken);
            }
            else
            {
                var newRecord = AttendanceRecord.Create(
                    student.StudentId,
                    student.StudentEnrollmentNumber,
                    student.StudentName,
                    request.Data.DepartmentId,
                    request.Data.CourseId,
                    request.Data.CourseCode,
                    request.Data.CourseName,
                    request.Data.Section,
                    request.Data.AcademicYear,
                    request.Data.Date,
                    student.Status,
                    request.Data.Type,
                    currentUserService.UserId ?? System.Guid.Empty,
                    currentUserService.UserName ?? "System",
                    student.Remarks,
                    student.TimeIn,
                    student.TimeOut);

                recordsToAdd.Add(newRecord);
            }
            processedCount++;
        }

        if (recordsToAdd.Count > 0)
        {
            await attendanceRepository.AddRangeAsync(recordsToAdd, cancellationToken);
        }

        await unitOfWork.SaveChangesAsync(cancellationToken);

        return Result<int>.Success(processedCount);
    }
}
