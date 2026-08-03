using System.Threading;
using System.Threading.Tasks;
using AutoMapper;
using CampusLifeOS.Application.Common.Interfaces;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Attendance.DTOs;
using CampusLifeOS.Domain.Interfaces;
using MediatR;

namespace CampusLifeOS.Application.Features.Attendance.Commands.UpdateAttendanceRecord;

public class UpdateAttendanceRecordCommandHandler(
    IAttendanceRepository attendanceRepository,
    IUnitOfWork unitOfWork,
    IMapper mapper) : IRequestHandler<UpdateAttendanceRecordCommand, Result<AttendanceRecordDto>>
{
    public async Task<Result<AttendanceRecordDto>> Handle(UpdateAttendanceRecordCommand request, CancellationToken cancellationToken)
    {
        var record = await attendanceRepository.GetByIdAsync(request.Id, cancellationToken);
        if (record == null)
        {
            return Result<AttendanceRecordDto>.Failure("Attendance record not found.");
        }

        record.UpdateStatus(request.Status, request.Remarks);
        
        await attendanceRepository.UpdateAsync(record, cancellationToken);
        await unitOfWork.SaveChangesAsync(cancellationToken);

        var dto = mapper.Map<AttendanceRecordDto>(record);
        return Result<AttendanceRecordDto>.Success(dto);
    }
}
