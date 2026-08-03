using System.Threading;
using System.Threading.Tasks;
using CampusLifeOS.Application.Common.Interfaces;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Domain.Interfaces;
using MediatR;

namespace CampusLifeOS.Application.Features.Attendance.Commands.DeleteAttendanceRecord;

public class DeleteAttendanceRecordCommandHandler(
    IAttendanceRepository attendanceRepository,
    IUnitOfWork unitOfWork) : IRequestHandler<DeleteAttendanceRecordCommand, Result>
{
    public async Task<Result> Handle(DeleteAttendanceRecordCommand request, CancellationToken cancellationToken)
    {
        var success = await attendanceRepository.DeleteAsync(request.Id, cancellationToken);
        if (!success)
        {
            return Result.Failure("Attendance record not found or could not be deleted.");
        }

        await unitOfWork.SaveChangesAsync(cancellationToken);
        return Result.Success();
    }
}
