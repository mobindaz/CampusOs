using MediatR;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Hostel.DTOs;
using CampusLifeOS.Domain.Interfaces;

namespace CampusLifeOS.Application.Features.Hostel.Queries.GetStudentHostelAllocation;

public class GetStudentHostelAllocationQueryHandler(IRoomAllocationRepository repository) : IRequestHandler<GetStudentHostelAllocationQuery, Result<RoomAllocationDto>>
{
    public async Task<Result<RoomAllocationDto>> Handle(GetStudentHostelAllocationQuery request, CancellationToken cancellationToken)
    {
        var a = await repository.GetByStudentIdAsync(request.StudentId, cancellationToken);
        if(a == null) return Result<RoomAllocationDto>.Failure(new[] { "No allocation found" });
        
        return Result<RoomAllocationDto>.Success(new RoomAllocationDto(a.Id, a.AllocationNumber, a.StudentId, a.StudentEnrollmentNumber, a.StudentName, a.StudentEmail, a.StudentDepartment, a.HostelBlockId, a.BlockName, a.HostelRoomId, a.RoomNumber, a.BedNumber, a.AllocatedFrom, a.AllocatedTo, a.MonthlyRent, a.FeePaid, a.Status, a.Status.ToString(), a.CreatedAt));
    }
}
