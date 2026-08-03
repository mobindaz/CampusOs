using System;
using System.Threading;
using System.Threading.Tasks;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.DTOs;
using MediatR;

namespace CampusLifeOS.Application.Commands.ApplyForTc;

public class ApplyForTcCommandHandler : IRequestHandler<ApplyForTcCommand, Result<TcApplicationDto>>
{
    public Task<Result<TcApplicationDto>> Handle(ApplyForTcCommand request, CancellationToken cancellationToken)
    {
        // Placeholder for handler logic
        return Task.FromResult(Result<TcApplicationDto>.Success(new TcApplicationDto(
            Guid.NewGuid(), "TC-2024-00001", request.Data.StudentId, request.Data.StudentName,
            request.Data.StudentEnrollmentNumber, request.Data.StudentEmail, request.Data.StudentDepartment,
            request.Data.StudentProgram, request.Data.AdmissionDate, request.Data.LastAttendanceDate,
            request.Data.ReasonForLeaving, Domain.Enumerations.TcApplicationStatus.Applied, "Applied",
            Guid.NewGuid(), "Default", 1, "Initial", DateTime.UtcNow, null, null, null, 0, new(), new(), DateTime.UtcNow
        )));
    }
}
